from app.models.user import User
from werkzeug.security import generate_password_hash
from datetime import datetime
from app import db


def register_user(username, email, password, role="Pracownik"):
    """Tworzy nowego użytkownika"""
    
    #Sprawdzenie czy uzytkownik juz istnieje
    existing_user = User.query.filter(
        (User.username == username) | (User.email == email)
    ).first()
    if existing_user:
        return None, "User already exists"
    
    #Hashowanie hasła
    hashed_password = generate_password_hash(password)
    
    # Utworzenie obiektu użytkownika
    new_user = User(
        username=username,
        email=email,
        password_hash=hashed_password,
        role=role
    )
    
    db.session.add(new_user)
    db.session.commit()
    
    return new_user, None



def get_all_users():
    """Zwraca listę wszystkich użytkowników z bazy"""
<<<<<<< HEAD
    return User.query.all()
    
def get_user_by_id(user_id):
    return User.query.get(user_id)
=======
    return User.query.all()
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
