from app import db
from datetime import datetime

class Document(db.Model):
    __tablename__ = 'documents'
    
    document_id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.user_id'), nullable=False)
    category = db.Column(db.String(20), nullable=False)  # 'invoice', 'report', 'other'
    title = db.Column(db.String(255), nullable=True)
    file_path = db.Column(db.String(255), nullable=True, unique=True)
    extension = db.Column(db.String(10), nullable=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    
    user = db.relationship('User', backref=db.backref('documents', lazy=True))

    def __repr__(self):
        return f'<Document {self.title} ({self.category})>'