from app import db
from datetime import datetime

class Report(db.Model):
    __tablename__ = 'reports'
    
    report_id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.user_id'), nullable=False)
    document_id = db.Column(db.Integer, db.ForeignKey('documents.document_id'), unique=True, nullable=False)
    period_start = db.Column(db.Date, nullable=False)
    period_end = db.Column(db.Date, nullable=False)
    total_income = db.Column(db.Numeric(10, 2), nullable=False)
    total_vat = db.Column(db.Numeric(10, 2), nullable=False)
    generated_at = db.Column(db.DateTime, default=datetime.utcnow)


    
    user = db.relationship('User', backref=db.backref('reports', lazy=True))
    document = db.relationship('Document', backref='report_doc', uselist=False)


    def __repr__(self):
        return f'<Report {self.period_start} - {self.period_end} - {self.total_income}>'