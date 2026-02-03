from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
from app.config import Config
from flask_jwt_extended import JWTManager



db = SQLAlchemy() #obiekt bazy, importowany w modelach


def create_app():   #tworzenie głównej instancji odbywa się teraz w funkcji
  
    app = Flask(__name__) 


    app.config.from_object(Config)  # Ładuje klasę Config z pliku app/config.py
<<<<<<< HEAD
    CORS(app)  # do Reacta
    jwt = JWTManager(app)
    db.init_app(app)
=======
    CORS(app, resources={r"/*": {"origins": "*"}},
     supports_credentials=True,
     expose_headers=["Authorization"],
     allow_headers=["Content-Type", "Authorization"])
  # do Reacta
    jwt = JWTManager(app)
    db.init_app(app)
    app.url_map.strict_slashes = False

>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
    
    
    
    # Tu importujemy i rejestrujemy routesy
    from app.routes.test import test_bp
    app.register_blueprint(test_bp, url_prefix='/test')
    
    from app.routes.users import users_bp
    app.register_blueprint(users_bp, url_prefix='/users')
    
    from app.routes.auth import auth_bp
    app.register_blueprint(auth_bp, url_prefix='/auth')
<<<<<<< HEAD
    
=======
        
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
    from app.routes.clients import clients_bp
    app.register_blueprint(clients_bp, url_prefix='/clients')

    from app.routes.invoices import invoices_bp
    app.register_blueprint(invoices_bp, url_prefix='/invoices')

    from app.routes.reports import reports_bp
    app.register_blueprint(reports_bp, url_prefix='/reports')

    from app.routes.documents import documents_bp
    app.register_blueprint(documents_bp, url_prefix='/documents')
<<<<<<< HEAD

    from app.routes.invoice_routes import invoice_items_bp
    app.register_blueprint(invoice_items_bp)

=======
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
    
    return app