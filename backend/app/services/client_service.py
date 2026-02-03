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