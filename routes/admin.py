import re
from flask import Blueprint, jsonify, request, session
from extensions import db
from models import User
from permissions import roles_required
from werkzeug.security import check_password_hash, generate_password_hash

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