from flask import Blueprint, jsonify, request
from app.services.auth_service import login_user
<<<<<<< HEAD
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.services.user_service import get_user_by_id
=======
from flask_jwt_extended import create_access_token
from app.models.user import User
from werkzeug.security import check_password_hash


>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc

auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    username = data.get('username')
    password = data.get('password')
<<<<<<< HEAD
    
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
=======

    user = User.query.filter_by(username=username).first()
    if not user or not check_password_hash(user.password_hash, password):
        return jsonify({"msg": "Bad username or password"}), 401

    access_token = create_access_token(identity=user.user_id)

    return jsonify({"access_token": access_token}), 200
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
