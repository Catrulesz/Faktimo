import os

basedir = os.path.abspath(os.path.dirname(__file__))

class Config:
    SECRET_KEY = 'TUTAJ KLUCZ'
    JWT_SECRET_KEY = 'TUTAJ KLUCZ'
    
    # pełna ścieżka do app.db
    SQLALCHEMY_DATABASE_URI = 'sqlite:///' + os.path.join(os.path.dirname(basedir), 'app.db')
    SQLALCHEMY_TRACK_MODIFICATIONS = False

    DEBUG = True