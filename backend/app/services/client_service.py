<<<<<<< HEAD
from app.models.client import Client
from app import db

def get_all_clients():
    """Zwraca listę wszystkich klientów z bazy"""
    return Client.query.all()


def add_client(name, address, nip, email, phone):
    """Tworzy nowego klienta"""
    
    existing_nip = None
    existing_email = None


    if nip: 
        existing_nip = Client.query.filter(Client.nip == nip).first()
    if email:
        existing_email = Client.query.filter(Client.email == email).first()

    if existing_email or existing_nip :
        return None, "Klient o podanym adresie NIP, lub emailu juz istnieje!"
    
    
    # Utworzenie obiektu klienta
    new_client = Client(
        name=name,
        address=address,
        nip=nip,
        email=email,
        phone=phone
    )
    
    db.session.add(new_client)
    db.session.commit()
    
    return new_client, None


def update_client(client_id, name=None, address=None, nip=None, email=None, phone=None):
    """Aktualizuje klienta"""
    
    client = Client.query.get(client_id)
    if not client:
        return None, "Klient nie istnieje"

    if nip and nip != client.nip:
        existing_nip = Client.query.filter(Client.nip == nip).first()
        if existing_nip:
            return None, "Podany NIP jest już używany przez innego klienta"

   
    if email and email != client.email:
        existing_email = Client.query.filter(Client.email == email).first()
        if existing_email:
            return None, "Podany email jest już używany przez innego klienta"
    
    
    if name:
        client.name = name
    if address:
        client.address = address
    if nip:
        client.nip = nip
    if email:
        client.email = email
    if phone:
        client.phone = phone
    

    db.session.commit()
    
    return client, None

def delete_client(client_id):
    """Usuwa danego klienta"""

    client = Client.query.get(client_id)

    if not client:
        return None, "Klient nie istnieje"

    db.session.delete(client)
    db.session.commit()

    return True, None
=======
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
    
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
