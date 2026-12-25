import re
from flask import Blueprint, jsonify, request, session
from extensions import db
from models import User
from permissions import roles_required
from werkzeug.security import check_password_hash, generate_password_hash
import json
import os
from flask import current_app
import subprocess
import shutil
from flask import send_from_directory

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

# ===========================================================================================
# 16. АДМІН-ПАНЕЛЬ (КЕРУВАННЯ БЕКАПАМИ)
# ===========================================================================================

BACKUP_FILE_RE = re.compile(r'^srm_(?:db|contracts)_\d{4}-\d{2}-\d{2}_\d{4}\.(?:dump|tar\.gz)$')


def _resolve_backup_dir():
    configured = (
        current_app.config.get('BACKUP_DIR')
        or os.getenv('BACKUP_DIR')
    )
    if configured:
        return configured
    if os.path.isdir('/mnt/usb/backups'):
        return '/mnt/usb/backups'
    return os.path.join(current_app.root_path, 'backups_mock')


def _resolve_backup_script():
    return (
        current_app.config.get('BACKUP_SCRIPT_PATH')
        or os.getenv('BACKUP_SCRIPT_PATH')
        or '/usr/local/bin/backup_srm.sh'
    )


def _resolve_backup_log():
    configured = (
        current_app.config.get('BACKUP_LOG_PATH')
        or os.getenv('BACKUP_LOG_PATH')
    )
    if configured:
        return configured
    if os.path.exists('/var/log/srm_backup.log'):
        return '/var/log/srm_backup.log'
    return os.path.join(current_app.root_path, 'logs', 'backup.log')


def _is_valid_backup_filename(filename):
    return bool(filename) and bool(BACKUP_FILE_RE.match(filename))


def _get_disk_info(path):
    target = path if os.path.exists(path) else os.path.dirname(path)
    if not target or not os.path.exists(target):
        return {
            'mounted': False,
            'total_bytes': 0,
            'used_bytes': 0,
            'free_bytes': 0,
            'used_pct': 0,
        }

    try:
        usage = shutil.disk_usage(target)
        total = usage.total
        free = usage.free
        used = usage.used
    except OSError:
        return {
            'mounted': False,
            'total_bytes': 0,
            'used_bytes': 0,
            'free_bytes': 0,
            'used_pct': 0,
        }

    used_pct = round((used / total) * 100, 1) if total > 0 else 0
    mounted = os.path.ismount('/mnt/usb') if path.startswith('/mnt/usb') else True

    return {
        'mounted': mounted,
        'total_bytes': total,
        'used_bytes': used,
        'free_bytes': free,
        'used_pct': used_pct,
    }


def _read_text_tail(path, max_bytes=16384):
    if not path or not os.path.exists(path):
        return ''
    size = os.path.getsize(path)
    if size == 0:
        return ''
    with open(path, 'rb') as f:
        if size > max_bytes:
            f.seek(-max_bytes, os.SEEK_END)
            f.readline()
        return f.read().decode('utf-8', errors='replace')


@admin_bp.route('/api/admin/backups', methods=['GET'])
@roles_required('admin')
def get_admin_backups():
    backup_dir = _resolve_backup_dir()
    script_path = _resolve_backup_script()
    log_path = _resolve_backup_log()

    files = []
    if os.path.isdir(backup_dir):
        for name in sorted(os.listdir(backup_dir), reverse=True):
            if not _is_valid_backup_filename(name):
                continue
            full_path = os.path.join(backup_dir, name)
            if not os.path.isfile(full_path):
                continue
            stat = os.stat(full_path)
            kind = 'db' if name.startswith('srm_db_') else 'code'
            files.append({
                'name': name,
                'kind': kind,
                'size_bytes': stat.st_size,
                'mtime': int(stat.st_mtime),
            })

    return jsonify({
        'success': True,
        'backup_dir': backup_dir,
        'script_path': script_path,
        'script_exists': os.path.isfile(script_path) and os.access(script_path, os.X_OK),
        'schedule': 'Щоденно о 02:30 (ротація 14 днів)',
        'disk': _get_disk_info(backup_dir),
        'files': files,
        'log_path': log_path,
        'log_tail': _read_text_tail(log_path),
    }), 200


@admin_bp.route('/api/admin/backups/run', methods=['POST'])
@roles_required('admin')
def run_admin_backup():
    script_path = _resolve_backup_script()
    log_path = _resolve_backup_log()

    if not os.path.isfile(script_path):
        return jsonify({
            'success': False,
            'message': f'Скрипт бекапу не знайдено ({script_path}). На ноутбуці можна задати BACKUP_DIR для перегляду мок-файлів.',
        }), 400

    if not os.access(script_path, os.X_OK):
        return jsonify({
            'success': False,
            'message': f'Скрипт бекапу не має прав на запуск: {script_path}',
        }), 400

    try:
        proc = subprocess.run(
            [script_path],
            stdout=subprocess.PIPE, stderr=subprocess.PIPE,
            universal_newlines=True,
            timeout=300,
            check=False,
        )
    except subprocess.TimeoutExpired:
        return jsonify({'success': False, 'message': 'Перевищено час очікування виконання бекапу (300с)'}), 504
    except Exception as exc:
        return jsonify({'success': False, 'message': f'Помилка запуску скрипта: {exc}'}), 500

    output = (proc.stdout or '') + (('\n' + proc.stderr) if proc.stderr else '')
    try:
        os.makedirs(os.path.dirname(log_path), exist_ok=True)
        with open(log_path, 'a', encoding='utf-8') as f:
            f.write(f'\n--- manual run (rc={proc.returncode}) ---\n{output.strip()}\n')
    except OSError:
        pass

    if proc.returncode != 0:
        return jsonify({
            'success': False,
            'message': f'Скрипт завершився з кодом {proc.returncode}',
            'output': output[-4000:],
        }), 500

    return jsonify({
        'success': True,
        'message': 'Резервне копіювання виконано успішно',
        'output': output[-4000:],
    }), 200


@admin_bp.route('/api/admin/backups/<filename>/download', methods=['GET'])
@roles_required('admin')
def download_admin_backup(filename):
    if not _is_valid_backup_filename(filename):
        return jsonify({'success': False, 'message': 'Некоректне ім’я файлу бекапу'}), 400
    backup_dir = _resolve_backup_dir()
    full_path = os.path.abspath(os.path.join(backup_dir, filename))
    if not full_path.startswith(os.path.abspath(backup_dir) + os.sep) or not os.path.isfile(full_path):
        return jsonify({'success': False, 'message': 'Файл не знайдено'}), 404
    return send_from_directory(backup_dir, filename, as_attachment=True)


@admin_bp.route('/api/admin/backups/<filename>', methods=['DELETE'])
@roles_required('admin')
def delete_admin_backup(filename):
    if not _is_valid_backup_filename(filename):
        return jsonify({'success': False, 'message': 'Некоректне ім’я файлу бекапу'}), 400
    backup_dir = _resolve_backup_dir()
    full_path = os.path.abspath(os.path.join(backup_dir, filename))
    if not full_path.startswith(os.path.abspath(backup_dir) + os.sep) or not os.path.isfile(full_path):
        return jsonify({'success': False, 'message': 'Файл не знайдено'}), 404
    os.remove(full_path)
    return jsonify({'success': True, 'message': f'Файл {filename} видалено'}), 200

@admin_bp.route('/api/admin/backups/<filename>/restore', methods=['POST'])
@roles_required('admin')
def restore_admin_backup(filename):
    if not _is_valid_backup_filename(filename):
        return jsonify({'success': False, 'message': 'Некоректне ім’я файлу бекапу'}), 400

    backup_dir = _resolve_backup_dir()
    full_path = os.path.abspath(os.path.join(backup_dir, filename))
    if not full_path.startswith(os.path.abspath(backup_dir) + os.sep) or not os.path.isfile(full_path):
        return jsonify({'success': False, 'message': 'Файл не знайдено'}), 404

    restore_script = '/usr/local/bin/restore_srm.sh'
    if not (os.path.isfile(restore_script) and os.access(restore_script, os.X_OK)):
        return jsonify({'success': False, 'message': 'Скрипт відновлення недоступний'}), 400

    try:
        proc = subprocess.run(
            [restore_script, full_path],
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            universal_newlines=True,
            timeout=600,
            check=False,
        )
    except subprocess.TimeoutExpired:
        return jsonify({'success': False, 'message': 'Перевищено час очікування відновлення (600с)'}), 504
    except Exception as exc:
        return jsonify({'success': False, 'message': f'Помилка запуску відновлення: {exc}'}), 500

    output = (proc.stdout or '') + (('\n' + proc.stderr) if proc.stderr else '')
    if proc.returncode != 0:
        return jsonify({
            'success': False,
            'message': f'Відновлення завершилося з кодом {proc.returncode}',
            'output': output[-4000:],
        }), 500

    return jsonify({
        'success': True,
        'message': f'Бекап {filename} відновлено',
        'output': output[-4000:],
    }), 200
