import logging
from flask import Blueprint, render_template, request, jsonify, session, redirect, current_app
from werkzeug.security import check_password_hash, generate_password_hash
from extensions import db
from models import User
from logging_setup import log_event


auth_bp = Blueprint('auth', __name__)


# 3.1. Основна адреса
@auth_bp.route('/')
def login():
    return render_template('login.html')
# ---------------------------------------------------------------------------------------------

# 3.2. Авторизація користувача (API)
@auth_bp.route('/api/login', methods=['POST'])
def login_page():
    data = request.get_json() or {}

    user_name = data.get('userName')
    user_password = data.get('userPassword')

    if not user_name or not user_password:
        return jsonify({'success': False, 'message': 'Логін та пароль обов’язкові'}), 400

    found_user = User.query.filter_by(user_name_db=user_name).first()
    password_ok = False

    if found_user:
        stored_password = found_user.user_password_db or ''
        if stored_password.startswith(('scrypt:', 'pbkdf2:', 'argon2:')):
            password_ok = check_password_hash(stored_password, user_password)
        elif stored_password == user_password:
            found_user.user_password_db = generate_password_hash(user_password)
            db.session.commit()
            password_ok = True

    if found_user and password_ok:
        session.clear()
        session['user_in_session'] = found_user.user_name_db
        session['user_id'] = found_user.id
        session['user_role'] = found_user.role_db
        log_event(
            current_app._get_current_object(),
            cat='AUTH',
            code='AUTH_LOGIN_OK',
            msg='User logged in',
            status=200,
            user_id=found_user.id,
            user=found_user.user_name_db,
        )
        return jsonify({'success': True, 'message': 'Успішний вхід!'}), 200
    else:
        log_event(
            current_app._get_current_object(),
            level=logging.WARNING,
            cat='AUTH',
            code='AUTH_LOGIN_FAIL',
            msg=f'Failed login attempt for {user_name}',
            status=401,
            user_id=found_user.id if found_user else '-',
            user=user_name or '-',
        )
        return jsonify({'success': False, 'message': 'Невірний логін або пароль!'}), 401
# ---------------------------------------------------------------------------------------------

# 3.3. Вихід із системи
@auth_bp.route('/logout')
def logout():
    session.clear()
    log_event(
        current_app._get_current_object(),
        cat='AUTH',
        code='AUTH_LOGOUT',
        msg='User logged out',
        status=302,
        user_id=session.get('user_id', '-'),
        user=session.get('user_in_session', '-'),
    )
    return redirect('/')
# ---------------------------------------------------------------------------------------------

# 3.4. Головна панель управління (HTML)
@auth_bp.route('/dashboard')
def dashboard():
    user_name = session.get('user_in_session')
    user_role = session.get('user_role')

    if not user_name:
        return redirect('/')

    return render_template(
        'dashboard.html',
        user_name_with_session=user_name,
        user_role=user_role,
    )
# ---------------------------------------------------------------------------------------------