import re
from flask import Blueprint, jsonify, request, session
from extensions import db
from models import User
from permissions import roles_required
from werkzeug.security import check_password_hash, generate_password_hash
import json
import os
from flask import current_app

admin_bp = Blueprint('admin', __name__)

ALLOWED_ROLES = ('admin', 'user', 'accountant', 'guest')
EMAIL_RE = re.compile(r'^[^@\s]+@[^@\s]+\.[^@\s]+$')


# ===========================================================================================
# 14. АДМІН-ПАНЕЛЬ (КЕРУВАННЯ КОРИСТУВАЧАМИ)
# ===========================================================================================

# 14.1. Серіалізація користувача для відповіді API
def _serialize_user(user):
    return {
        'id': user.id,
        'user_name': user.user_name_db,
        'email': user.email_db or '',
        'role': user.role_db,
    }
# -------------------------------------------------------------------------------------------

# 14.2. Отримання списку користувачів (GET)
@admin_bp.route('/api/admin/users', methods=['GET'])
@roles_required('admin')
def get_users():
    users = User.query.order_by(User.id.asc()).all()
    return jsonify({
        'success': True,
        'allowed_roles': list(ALLOWED_ROLES),
        'users': [_serialize_user(u) for u in users],
    }), 200
# -------------------------------------------------------------------------------------------

# 14.3. Створення нового акаунту (POST)
@admin_bp.route('/api/admin/users', methods=['POST'])
@roles_required('admin')
def create_user():
    data = request.get_json() or {}
    user_name = (data.get('user_name') or '').strip()
    email = (data.get('email') or '').strip().lower()
    password = data.get('password') or ''
    role = data.get('role') or 'user'

    if not user_name or not password:
        return jsonify({'success': False, 'message': 'Логін і пароль обов’язкові'}), 400

    if email and not EMAIL_RE.match(email):
        return jsonify({'success': False, 'message': 'Некоректний формат email'}), 400

    if role not in ALLOWED_ROLES:
        return jsonify({
            'success': False,
            'message': f'Недопустима роль. Дозволені: {", ".join(ALLOWED_ROLES)}',
        }), 400

    if User.query.filter_by(user_name_db=user_name).first():
        return jsonify({'success': False, 'message': 'Користувач з таким логіном уже існує'}), 409

    user = User(
        user_name_db=user_name,
        email_db=email or None,
        user_password_db=generate_password_hash(password),
        role_db=role,
    )
    db.session.add(user)
    db.session.commit()

    return jsonify({
        'success': True,
        'message': 'Користувача створено',
        'user': _serialize_user(user),
    }), 201
# -------------------------------------------------------------------------------------------

# 14.4. Оновлення ролі користувача (PUT)
@admin_bp.route('/api/admin/users/<int:user_id>/role', methods=['PUT'])
@roles_required('admin')
def update_user_role(user_id):
    data = request.get_json() or {}
    new_role = data.get('role')

    if new_role not in ALLOWED_ROLES:
        return jsonify({
            'success': False,
            'message': f'Недопустима роль. Дозволені: {", ".join(ALLOWED_ROLES)}',
        }), 400

    user = db.session.get(User, user_id)
    if not user:
        return jsonify({'success': False, 'message': 'Користувача не знайдено'}), 404

    if user.role_db == 'admin' and new_role != 'admin':
        admin_count = User.query.filter_by(role_db='admin').count()
        if admin_count <= 1:
            return jsonify({
                'success': False,
                'message': 'Неможливо зняти роль admin з останнього адміністратора',
            }), 400

    user.role_db = new_role
    db.session.commit()

    if session.get('user_id') == user.id:
        session['user_role'] = new_role

    return jsonify({
        'success': True,
        'message': 'Роль оновлено',
        'user': _serialize_user(user),
    }), 200
# -------------------------------------------------------------------------------------------

# 14.5. Оновлення імені користувача / логіна (PUT)
@admin_bp.route('/api/admin/users/<int:user_id>/username', methods=['PUT'])
@roles_required('admin')
def update_user_username(user_id):
    data = request.get_json() or {}
    new_user_name = (data.get('user_name') or '').strip()

    if not new_user_name:
        return jsonify({'success': False, 'message': 'Ім’я користувача не може бути порожнім'}), 400

    user = db.session.get(User, user_id)
    if not user:
        return jsonify({'success': False, 'message': 'Користувача не знайдено'}), 404

    existing = User.query.filter(
        User.user_name_db == new_user_name,
        User.id != user.id,
    ).first()
    if existing:
        return jsonify({'success': False, 'message': 'Користувач з таким логіном уже існує'}), 409

    user.user_name_db = new_user_name
    db.session.commit()

    if session.get('user_id') == user.id:
        session['user_name'] = new_user_name

    return jsonify({
        'success': True,
        'message': 'Ім’я користувача оновлено',
        'user': _serialize_user(user),
    }), 200
# -------------------------------------------------------------------------------------------

# 14.6. Зміна пароля користувача (PUT)
@admin_bp.route('/api/admin/users/<int:user_id>/password', methods=['PUT'])
@roles_required('admin')
def update_user_password(user_id):
    data = request.get_json() or {}
    new_password = data.get('password') or ''

    if not new_password:
        return jsonify({'success': False, 'message': 'Новий пароль не може бути порожнім'}), 400

    user = db.session.get(User, user_id)
    if not user:
        return jsonify({'success': False, 'message': 'Користувача не знайдено'}), 404

    user.user_password_db = generate_password_hash(new_password)
    db.session.commit()

    return jsonify({
        'success': True,
        'message': 'Пароль оновлено',
    }), 200
# -------------------------------------------------------------------------------------------

# 14.7. Видалення акаунту користувача (DELETE)
@admin_bp.route('/api/admin/users/<int:user_id>', methods=['DELETE'])
@roles_required('admin')
def delete_user(user_id):
    user = db.session.get(User, user_id)
    if not user:
        return jsonify({'success': False, 'message': 'Користувача не знайдено'}), 404

    if session.get('user_id') == user.id:
        return jsonify({'success': False, 'message': 'Неможливо видалити власний активний акаунт'}), 400

    if user.role_db == 'admin':
        admin_count = User.query.filter_by(role_db='admin').count()
        if admin_count <= 1:
            return jsonify({'success': False, 'message': 'Неможливо видалити останнього адміністратора'}), 400

    db.session.delete(user)
    db.session.commit()

    return jsonify({
        'success': True,
        'message': 'Користувача видалено',
    }), 200
# -------------------------------------------------------------------------------------------

# 14.8. Комплексне оновлення даних користувача (PUT)
@admin_bp.route('/api/admin/users/<int:user_id>', methods=['PUT'])
@roles_required('admin')
def update_user(user_id):
    data = request.get_json() or {}

    user = db.session.get(User, user_id)
    if not user:
        return jsonify({'success': False, 'message': 'Користувача не знайдено'}), 404

    new_user_name = (data.get('user_name') or '').strip()
    email_raw = (data.get('email') or '').strip().lower()
    new_role = data.get('role')
    new_password = data.get('password') or ''

    if not new_user_name:
        return jsonify({'success': False, 'message': 'Ім’я користувача не може бути порожнім'}), 400

    existing = User.query.filter(
        User.user_name_db == new_user_name,
        User.id != user.id,
    ).first()
    if existing:
        return jsonify({'success': False, 'message': 'Користувач з таким логіном уже існує'}), 409

    if email_raw and not EMAIL_RE.match(email_raw):
        return jsonify({'success': False, 'message': 'Некоректний формат email'}), 400

    if new_role not in ALLOWED_ROLES:
        return jsonify({
            'success': False,
            'message': f'Недопустима роль. Дозволені: {", ".join(ALLOWED_ROLES)}',
        }), 400

    if user.role_db == 'admin' and new_role != 'admin':
        admin_count = User.query.filter_by(role_db='admin').count()
        if admin_count <= 1:
            return jsonify({
                'success': False,
                'message': 'Неможливо зняти роль admin з останнього адміністратора',
            }), 400

    user.user_name_db = new_user_name
    user.email_db = email_raw or None
    user.role_db = new_role
    if new_password:
        user.user_password_db = generate_password_hash(new_password)

    db.session.commit()

    if session.get('user_id') == user.id:
        session['user_name'] = new_user_name
        session['user_role'] = new_role

    return jsonify({
        'success': True,
        'message': 'Дані користувача збережено',
        'user': _serialize_user(user),
    }), 200
# -------------------------------------------------------------------------------------------

# ===========================================================================================
# 15. АДМІН-ПАНЕЛЬ (ПЕРЕГЛЯД КРИТИЧНИХ ЛОГІВ)
# ===========================================================================================

def _resolve_log_path():
    configured = (
        current_app.config.get('APP_LOG_PATH')
        or os.getenv('APP_LOG_PATH')
        or os.path.join(current_app.root_path, 'logs', 'app.jsonl')
    )
    return configured


def _iter_log_files(base_path, max_backups=5):
    candidates = [f"{base_path}.{i}" for i in range(max_backups, 0, -1)]
    candidates.append(base_path)
    return [p for p in candidates if os.path.exists(p)]


def _read_tail_lines(path, max_lines=2000, max_bytes=2 * 1024 * 1024, max_backups=5):
    files = _iter_log_files(path, max_backups=max_backups)
    if not files:
        return []

    collected = []
    remaining_bytes = max_bytes

    for file_path in reversed(files):
        if remaining_bytes <= 0 or len(collected) >= max_lines:
            break

        file_size = os.path.getsize(file_path)
        if file_size == 0:
            continue

        read_size = min(file_size, remaining_bytes)
        with open(file_path, 'rb') as f:
            if file_size > read_size:
                f.seek(-read_size, os.SEEK_END)
                f.readline()
            raw = f.read().decode('utf-8', errors='replace')

        lines = raw.splitlines()
        need = max_lines - len(collected)
        if len(lines) > need:
            lines = lines[-need:]

        collected.extend(reversed(lines))
        remaining_bytes -= read_size

    collected.reverse()
    return collected


def _is_critical_entry(entry):
    level = str(entry.get('level') or '').upper()
    status = entry.get('status')
    code = str(entry.get('code') or '').upper()
    try:
        status_int = int(status) if status is not None else None
    except (TypeError, ValueError):
        status_int = None

    if level == 'ERROR' or (status_int is not None and status_int >= 500):
        return True
    if status_int == 403:
        return True
    if status_int == 401 or level == 'WARNING' or code == 'AUTH_LOGIN_FAIL':
        return True
    return False


@admin_bp.route('/api/admin/logs', methods=['GET'])
@roles_required('admin')
def get_admin_logs():
    req_filter = (request.args.get('req') or '').strip().lower()
    level_filter = (request.args.get('level') or '').strip().upper()
    only_critical = (request.args.get('only_critical') or '1').strip() not in ('0', 'false', 'False')

    try:
        limit = int(request.args.get('limit') or 100)
    except ValueError:
        limit = 100
    limit = max(1, min(limit, 1000))

    log_path = _resolve_log_path()
    lines = _read_tail_lines(log_path)

    parsed = []
    for line in lines:
        line = line.strip()
        if not line:
            continue
        try:
            entry = json.loads(line)
        except json.JSONDecodeError:
            continue
        if isinstance(entry, dict):
            parsed.append(entry)

    # Зведення по прочитаному хвості логу
    errors_5xx = 0
    forbidden_403 = 0
    auth_warnings = 0
    last_error_req = None

    for item in parsed:
        lvl = str(item.get('level') or '').upper()
        code = str(item.get('code') or '').upper()
        try:
            st = int(item.get('status')) if item.get('status') is not None else None
        except (TypeError, ValueError):
            st = None

        if lvl == 'ERROR' or (st is not None and st >= 500):
            errors_5xx += 1
            if item.get('req') and item.get('req') != '-':
                last_error_req = item.get('req')
        if st == 403:
            forbidden_403 += 1
        if st == 401 or lvl == 'WARNING' or code == 'AUTH_LOGIN_FAIL':
            auth_warnings += 1

    # Фільтрація для таблиці
    filtered = []
    for item in reversed(parsed):
        if req_filter and str(item.get('req') or '').strip().lower() != req_filter:
            continue
        if not req_filter:
            if level_filter and str(item.get('level') or '').upper() != level_filter:
                continue
            if only_critical and not _is_critical_entry(item):
                continue

        exc_text = item.get('exc')
        exc_preview = None
        if isinstance(exc_text, str) and exc_text:
            exc_lines = exc_text.splitlines()
            exc_preview = exc_lines[-1] if req_filter else None

        filtered.append({
            'ts': item.get('ts'),
            'level': item.get('level'),
            'cat': item.get('cat'),
            'code': item.get('code'),
            'req': item.get('req'),
            'db': item.get('db'),
            'user_id': item.get('user_id'),
            'user': item.get('user'),
            'ip': item.get('ip'),
            'method': item.get('method'),
            'path': item.get('path'),
            'status': item.get('status'),
            'ms': item.get('ms'),
            'msg': item.get('msg'),
            'has_exc': bool(exc_text),
            'exc': exc_text if req_filter else exc_preview,
        })
        if len(filtered) >= limit:
            break

    return jsonify({
        'success': True,
        'log_path': log_path,
        'summary': {
            'errors_5xx': errors_5xx,
            'forbidden_403': forbidden_403,
            'auth_warnings': auth_warnings,
            'last_error_req': last_error_req,
            'scanned_lines': len(parsed),
        },
        'logs': filtered,
    }), 200