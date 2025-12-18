from app.models.invoice import Invoice
from app.models.client import Client
from app import db
from app.services.document_service import create_document

def get_all_invoices():
    """Zwraca listę wszystkich faktur z bazy"""
    return Invoice.query.all()

def get_invoice(invoice_id):

    invoice = Invoice.query.filter(Invoice.invoice_id == invoice_id).first()
    if not invoice:
        return None, "Invoice doesn't exist"

    return invoice, None


def add_invoice(user_id, client_id, invoice_number, issue_date, due_date, total_amount, status):
    """Tworzy nową fakturę"""
    
    #Sprawdzenie czy numer faktury istnieje juz w bazie
    existing_invoice = Invoice.query.filter(
        (Invoice.invoice_number == invoice_number)
    ).first()
    if existing_invoice:
        return None, "Invoice number exists"

    #Sprawdzenie czy dany klient istnieje w bazie
    existing_client = Client.query.filter(
        (Client.client_id == client_id)
    ).first()
    if not existing_client:
        return None, "Client not exists"

    doc = create_document(user_id, category='invoice', title=f'Faktura {invoice_number}')
    
    ALLOWED_STATUSES = ['draft', 'sent', 'paid', 'overdue']

    if status not in ALLOWED_STATUSES:
        status = 'draft'

    # Utworzenie obiektu faktury
    new_invoice = Invoice(
        user_id=user_id,
        client_id=client_id,
        invoice_number=invoice_number,
        issue_date=issue_date,
        due_date=due_date,
        total_amount=total_amount,
        status=status,
        document_id=doc.document_id
    )
    
    db.session.add(new_invoice)
    

    
    
    db.session.commit()

    return new_invoice, None


def update_invoice(invoice_id, due_date=None, total_amount=None, status=None):
    
    """Funkcja dla admina do edycji faktury"""
    #admin moze zmieniać datę opłacenia faktury, wartość faktury oraz jej status
    
    invoice = Invoice.query.get(invoice_id)
    
    if not invoice:
        return None, "Faktura nie istnieje"

    if total_amount is not None and total_amount < 0:
        return None, "Wartość faktury nie może być ujemna"

    if due_date:
        invoice.due_date = due_date
    if total_amount is not None:
        invoice.total_amount = total_amount
    if status:
        invoice.status = status
   
 
    db.session.commit()
    
    return invoice, None



def delete_invoice(invoice_id):

    invoice = Invoice.query.get(invoice_id)

    if not invoice:
        return None, "Faktura nie istnieje"

    db.session.delete(invoice)
    db.session.commit()

    return True, None