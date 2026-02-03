from app.models.user import User
from werkzeug.security import check_password_hash
from werkzeug.security import generate_password_hash
from flask_jwt_extended import create_access_token
from datetime import datetime
from app import db


def login_user(username, password):
    user = User.query.filter_by(username=username).first()
    if not user:
        return None, "User not found"
        
    
    if not check_password_hash(user.password_hash, password):
        return None, "Incorrect password"
        
        
    user.last_login = datetime.utcnow()
    db.session.commit()
        
    token = create_access_token(identity=str(user.user_id), additional_claims={"role": user.role})
    return token, None
