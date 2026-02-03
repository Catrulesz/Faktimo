from flask import Blueprint, jsonify, request
from app.services.user_service import register_user, get_all_users
from flask_jwt_extended import jwt_required
from app.utils.decorators import admin_required

users_bp = Blueprint('users', __name__)


@users_bp.route('/get_all_users', methods=['GET'])
def get_users():
    """Zwraca listę użytkowników z bazy"""
    users = get_all_users()
    result = [{"user_id": u.user_id, "username": u.username, "role": u.role, "created_at" : u.created_at, "last_login": u.last_login} for u in users]
    return jsonify(result)
    
@users_bp.route('/register', methods=['POST'])
#@jwt_required()          
#@admin_required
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
    }), 201
