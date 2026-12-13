from functools import wraps
from flask import session, jsonify, redirect, request


def roles_required(*allowed_roles):
    def decorator(f):
        @wraps(f)
        def decorated_function(*args, **kwargs):
            user_name = session.get('user_in_session')
            user_role = session.get('user_role')

            # 1. Перевіряємо, чи користувач узагалі авторизований
            if not user_name:
                if request.path.startswith('/api/') or request.is_json:
                    return jsonify({'success': False, 'message': 'Потрібна авторизація'}), 401
                return redirect('/')

            # 2. Перевіряємо, чи входить роль користувача у дозволені для цього маршруту
            if user_role not in allowed_roles:
                if request.path.startswith('/api/') or request.is_json:
                    return jsonify({'success': False, 'message': 'Недостатньо прав доступу'}), 403
                return 'Недостатньо прав доступу', 403

            return f(*args, **kwargs)

        return decorated_function

    return decorator