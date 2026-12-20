# 1. Імпорти та константи безпеки
import json
import logging
import os
import re
import time
import uuid
from datetime import datetime, timezone
from logging.handlers import RotatingFileHandler
from flask import g, request, session
from werkzeug.exceptions import HTTPException
from flask import g, has_request_context, request, session

SENSITIVE_KEYS = re.compile(r'(password|passwd|pwd|token|secret|cookie|authorization)', re.I)
# ---------------------------------------------------------------------------------------------

# 2. Допоміжні функції маскування та визначення бази даних
def _mask_value(key: str, value):
    if SENSITIVE_KEYS.search(str(key)):
        return '***'
    return value


def _safe_db_alias(app) -> str:
    alias = app.config.get('DB_ALIAS')
    if alias:
        return str(alias)
    uri = app.config.get('SQLALCHEMY_DATABASE_URI') or ''
    if not uri:
        return '-'
    db_name = uri.rsplit('/', 1)[-1].split('?', 1)[0]
    return db_name or '-'
# ---------------------------------------------------------------------------------------------

# 3. Форматер JSON Lines
class JsonLinesFormatter(logging.Formatter):
    def format(self, record: logging.LogRecord) -> str:
        payload = {
            'ts': datetime.now(timezone.utc).isoformat(timespec='milliseconds'),
            'level': record.levelname,
            'cat': getattr(record, 'cat', 'APP'),
            'code': getattr(record, 'code', 'LOG_EVENT'),
            'req': getattr(record, 'req', '-'),
            'db': getattr(record, 'db', '-'),
            'user_id': getattr(record, 'user_id', '-'),
            'user': getattr(record, 'user', '-'),
            'ip': getattr(record, 'ip', '-'),
            'method': getattr(record, 'method', '-'),
            'path': getattr(record, 'path', '-'),
            'status': getattr(record, 'status', None),
            'ms': getattr(record, 'ms', None),
            'msg': _mask_value('msg', record.getMessage()),
        }
        if record.exc_info:
            payload['exc'] = self.formatException(record.exc_info)
        return json.dumps(payload, ensure_ascii=False)
# ---------------------------------------------------------------------------------------------

# 4. Ініціалізація логування та глобальні хуки Flask
def init_logging(app):
    base_dir = os.path.dirname(os.path.abspath(__file__))
    log_dir = os.path.join(base_dir, 'logs')
    os.makedirs(log_dir, exist_ok=True)

    log_path = os.path.join(log_dir, 'app.jsonl')
    handler = RotatingFileHandler(
        log_path,
        maxBytes=45 * 1024 * 1024,  # 4 МБ (в межах 3-5 МБ)
        backupCount=5,
        encoding='utf-8',
    )
    handler.setLevel(logging.INFO)
    handler.setFormatter(JsonLinesFormatter())

    app.logger.handlers.clear()
    app.logger.setLevel(logging.INFO)
    app.logger.addHandler(handler)
    app.logger.propagate = False

    @app.before_request
    def _before_request():
        g.req_id = request.headers.get('X-Request-ID') or uuid.uuid4().hex[:8]
        g.req_start = time.perf_counter()

        user_id = session.get('user_id')
        g.user_id = '-' if user_id is None else user_id
        g.user_name = session.get('user_in_session') or '-'

    @app.after_request
    def _after_request(response):
        elapsed_ms = round((time.perf_counter() - getattr(g, 'req_start', time.perf_counter())) * 1000, 2)
        response.headers['X-Request-ID'] = getattr(g, 'req_id', '-')
        if request.path.startswith('/static/'):
            return response
        log_event(
            app,
            level=logging.INFO,
            cat='APP',
            code='HTTP_REQUEST',
            msg='Request completed',
            status=response.status_code,
            ms=elapsed_ms,
        )
        return response

    @app.errorhandler(Exception)
    def _handle_exception(exc):
        if isinstance(exc, HTTPException):
            return exc
        elapsed_ms = round((time.perf_counter() - getattr(g, 'req_start', time.perf_counter())) * 1000, 2)
        log_event(
            app,
            level=logging.ERROR,
            cat='APP',
            code='APP_UNHANDLED_ERR',
            msg=str(exc),
            status=500,
            ms=elapsed_ms,
            exc_info=True,
        )
        return {'error': 'Internal Server Error', 'req_id': getattr(g, 'req_id', '-')}, 500
# ---------------------------------------------------------------------------------------------

# 5. Функція запису бізнес- та системних подій
def log_event(
    app,
    *,
    level: int = logging.INFO,
    cat: str = 'APP',
    code: str = 'EVENT',
    msg: str = '',
    status=None,
    ms=None,
    user_id=None,
    user=None,
    exc_info=False,
):
    ip = '-'
    method = '-'
    path = '-'
    req_id = '-'
    default_user_id = '-'
    default_user_name = '-'

    if has_request_context():
        ip = request.headers.get('X-Forwarded-For', request.remote_addr or '-').split(',')[0].strip()
        method = request.method
        path = request.path
        req_id = getattr(g, 'req_id', '-')
        default_user_id = getattr(g, 'user_id', '-')
        default_user_name = getattr(g, 'user_name', '-')

    extra = {
        'cat': cat,
        'code': code,
        'req': req_id,
        'db': _safe_db_alias(app),
        'user_id': user_id if user_id is not None else default_user_id,
        'user': user if user is not None else default_user_name,
        'ip': ip,
        'method': method,
        'path': path,
        'status': status,
        'ms': ms,
    }
    app.logger.log(level, msg, extra=extra, exc_info=exc_info)
# ---------------------------------------------------------------------------------------------