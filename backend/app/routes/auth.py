from flask import Blueprint, jsonify, request
from app.services.auth_service import login_user
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.services.user_service import get_user_by_id

auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    username = data.get('username')
    password = data.get('password')
    
    #walidacja wejścia, zanim wywołamy serwis
    if not username or not password:
        return jsonify({"error": "Brakujący login lub hasło"}), 400
        
    
    
    token, error = login_user(username, password)
    
    if error:
        return jsonify({"error": "Błędne dane logowania"}), 401
        
    return jsonify({"access_token": token}), 200
    
    

@auth_bp.route('/me', methods=['GET'])
@jwt_required()
def get_current_user():
    user_id = get_jwt_identity()   
    user = get_user_by_id(user_id)

    if not user:
        return jsonify({"error": "User not found"}), 404

    return jsonify({
        "user_id": user.user_id,
        "username": user.username,
        "email": user.email,
        "role": user.role,
        "created_at": user.created_at.isoformat(),
        "last_login": user.last_login.isoformat() if user.last_login else None
    }), 200
