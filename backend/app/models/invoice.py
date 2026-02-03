from app import db
from datetime import date

class Invoice(db.Model):
    __tablename__ = 'invoices'
    
    invoice_id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.user_id'), nullable=False)
    client_id = db.Column(db.Integer, db.ForeignKey('clients.client_id'), nullable=False)
    document_id = db.Column(db.Integer, db.ForeignKey('documents.document_id'), unique=True, nullable=False)
    invoice_number = db.Column(db.String(50), nullable=False, unique=True)
    issue_date = db.Column(db.Date, nullable=False, default=date.today)
    due_date = db.Column(db.Date, nullable=False, default=date(2025, 11, 30))
    total_amount = db.Column(db.Numeric(10, 2), nullable=False)
    status = db.Column(db.String(20), nullable=False, default='draft')

    client = db.relationship('Client', backref=db.backref('invoices', lazy=True))
    user = db.relationship('User', backref=db.backref('invoices', lazy=True))
    document = db.relationship('Document', backref='invoice_doc', uselist=False)

<<<<<<< HEAD
    # RELACJA Z POZYCJAMI
    items = db.relationship(
        "InvoiceItem",
        back_populates="invoice",
        cascade="all, delete-orphan"
    )

    def calculate_totals(self):
        """Sumuje gross_amount wszystkich pozycji i zapisuje w total_amount"""
        self.total_amount = sum(item.gross_amount for item in self.items)

    def __repr__(self):
        return f'<Invoice {self.invoice_number} - {self.status}>'
=======
    def __repr__(self):
        return f'<Invoice {self.invoice_number} - {self.status}>'
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
