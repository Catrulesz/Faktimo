from flask import Blueprint, jsonify, request
from app.services.auth_service import login_user
from flask_jwt_extended import create_access_token
from app.models.user import User
from werkzeug.security import check_password_hash



auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    username = data.get('username')
    password = data.get('password')

    user = User.query.filter_by(username=username).first()
    if not user or not check_password_hash(user.password_hash, password):
        return jsonify({"msg": "Bad username or password"}), 401

    access_token = create_access_token(identity=user.user_id)

    return jsonify({"access_token": access_token}), 200
