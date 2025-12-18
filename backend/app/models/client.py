from app import db

class Client(db.Model):
    __tablename__ = 'clients'
    
    client_id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    
    name = db.Column(db.String(255), nullable=False)
    address = db.Column(db.String(255))
    nip = db.Column(db.String(20), unique=True)
    email = db.Column(db.String(120))
    phone = db.Column(db.String(50))
    
    def __repr__(self):
        return f'<Client {self.name}>'