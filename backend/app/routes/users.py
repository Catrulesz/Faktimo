from flask import Blueprint, jsonify, request
from app.services.user_service import register_user, get_all_users
<<<<<<< HEAD
from flask_jwt_extended import jwt_required
from app.utils.decorators import admin_required
=======
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.models.user import User   # ← DODAJ TO
from werkzeug.security import check_password_hash, generate_password_hash
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc

users_bp = Blueprint('users', __name__)


@users_bp.route('/get_all_users', methods=['GET'])
def get_users():
    """Zwraca listę użytkowników z bazy"""
    users = get_all_users()
<<<<<<< HEAD
    result = [{"user_id": u.user_id, "username": u.username, "role": u.role, "created_at" : u.created_at, "last_login": u.last_login} for u in users]
    return jsonify(result)
    
@users_bp.route('/register', methods=['POST'])
#@jwt_required()          
#@admin_required
=======
    result = [{"id": u.user_id, "username": u.username, "role": u.role} for u in users]
    return jsonify(result)
    
@users_bp.route('/register', methods=['POST'])
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
def register():
    data = request.get_json()
    username = data.get("username")
    email = data.get("email")
    password = data.get("password")
    
    if not username or not email or not password:
        return jsonify({"error": "Missing fields"}), 400
    
    user, error = register_user(username, email, password)
    
    if error:
        return jsonify({"error": error}), 409
    
    return jsonify({
        "message": "User created successfully",
        "username": user.username,
        "email": user.email
<<<<<<< HEAD
    }), 201
=======
    }), 201

@users_bp.route('/me', methods=['GET'])
@jwt_required()
def get_current_user():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)

    if not user:
        return jsonify({"error": "Nie znaleziono użytkownika"}), 404

    return jsonify({
        "user_id": user.user_id,
        "username": user.username,
        "email": user.email,
        "role": user.role,
        "created_at": user.created_at
    }), 200

@users_bp.route('/change_password', methods=['PUT'])
@jwt_required()
def change_password():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)

    data = request.get_json()
    old_password = data.get("old_password")
    new_password = data.get("new_password")

    if not old_password or not new_password:
        return jsonify({"error": "Brakujące pola"}), 400

    if not check_password_hash(user.password_hash, old_password):
        return jsonify({"error": "Stare hasło nieprawidłowe"}), 401

    user.password_hash = generate_password_hash(new_password)
    db.session.commit()

    return jsonify({"message": "Hasło zostało zmienione"}), 200
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
