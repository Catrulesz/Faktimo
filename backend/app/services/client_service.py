# app/services/client_service.py
from app import db
from app.models.client import Client

def get_all_clients():
    return Client.query.order_by(Client.name).all()

def get_client_by_id(client_id):
    return Client.query.filter_by(client_id=client_id).first()

def add_client(name, address=None, nip=None, email=None, phone=None):
    # prosty check: uniklany NIP lub email
    if nip:
        exists = Client.query.filter_by(nip=nip).first()
        if exists:
            return None, "Klient z takim NIP już istnieje"
    if email:
        exists = Client.query.filter_by(email=email).first()
        if exists:
            return None, "Klient z takim emailem już istnieje"

    client = Client(name=name, address=address, nip=nip, email=email, phone=phone)
    db.session.add(client)
    db.session.commit()
    return client, None

def update_client(client_id, name=None, address=None, nip=None, email=None, phone=None):
    client = get_client_by_id(client_id)
    if not client:
        return None, "Klient nie istnieje"

    # opcjonalne walidacje unikalności NIP/email
    if nip and nip != client.nip:
        exists = Client.query.filter_by(nip=nip).first()
        if exists:
            return None, "Inny klient z takim NIP już istnieje"
    if email and email != client.email:
        exists = Client.query.filter_by(email=email).first()
        if exists:
            return None, "Inny klient z takim emailem już istnieje"

    client.name = name if name is not None else client.name
    client.address = address if address is not None else client.address
    client.nip = nip if nip is not None else client.nip
    client.email = email if email is not None else client.email
    client.phone = phone if phone is not None else client.phone

    db.session.commit()
    return client, None

def delete_client(client_id):
    client = get_client_by_id(client_id)
    if not client:
        return False, "Klient nie istnieje"
    # opcjonalnie: sprawdź zależności (np. faktury) i zablokuj usunięcie
    from app.models.invoice import Invoice
    invoices = Invoice.query.filter_by(client_id=client_id).first()
    if invoices:
        return False, "Nie można usunąć klienta powiązanego z fakturami"

    db.session.delete(client)
    db.session.commit()
    return True, None
    
