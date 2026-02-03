from app import db

class InvoiceItem(db.Model):
    __tablename__ = "invoice_items"

    item_id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    invoice_id = db.Column(
        db.Integer,
        db.ForeignKey("invoices.invoice_id", ondelete="CASCADE"),
        nullable=False
    )

    description = db.Column(db.Text, nullable=False)
    quantity = db.Column(db.Numeric(10, 2), nullable=False)
    unit_price = db.Column(db.Numeric(10, 2), nullable=False)
    
    gross_amount = db.Column(db.Numeric(10, 2), nullable=False)
    net_amount = db.Column(db.Numeric(10, 2), nullable=False)
    
    vat_rate = db.Column(db.Integer)
    vat_amount = db.Column(db.Numeric(10, 2))
    
    # Brakujące kolumny:
    additional_description = db.Column(db.Text)
    unit = db.Column(db.Text)
    discount_percent = db.Column(db.Numeric(5, 2), default=0)
    ryczalt_rate = db.Column(db.Integer)
    ryczalt_amount = db.Column(db.Numeric(10, 2))

    invoice = db.relationship("Invoice", back_populates="items")

    def __repr__(self):
        return f'<InvoiceItem {self.item_id}: {self.description[:30]}>'