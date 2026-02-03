from app.models.invoice import Invoice
<<<<<<< HEAD
from app.models.invoice_item import InvoiceItem
from app.models.client import Client
from app.models.user import User
from app import db
from app.services.document_service import create_document
from decimal import Decimal
=======
from app.models.client import Client
from app import db
from app.services.document_service import create_document
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc

def get_all_invoices():
    """Zwraca listę wszystkich faktur z bazy"""
    return Invoice.query.all()

def get_invoice(invoice_id):
<<<<<<< HEAD
    """Pobiera fakturę po ID"""
=======

>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
    invoice = Invoice.query.filter(Invoice.invoice_id == invoice_id).first()
    if not invoice:
        return None, "Invoice doesn't exist"

    return invoice, None


<<<<<<< HEAD
def add_invoice(user_id, client_id, invoice_number, issue_date, due_date, status, items_data):
    """
    Tworzy nową fakturę wraz z pozycjami
    
    items_data format:
    [
        {
            "description": "Laptop",
            "quantity": 1,
            "unit_price": 5000.00,
            "vat_rate": 23,
            "additional_description": "Optional",  # opcjonalne
            "unit": "szt",  # opcjonalne
            "discount_percent": 0,  # opcjonalne
            "ryczalt_rate": null,  # opcjonalne
            "ryczalt_amount": null  # opcjonalne
        },
        ...
    ]
    """
    
    # Walidacja użytkownika
    existing_user = User.query.get(user_id)
    if not existing_user:
        return None, "User does not exist"

    # Sprawdzenie czy dany klient istnieje w bazie
    existing_client = Client.query.filter(
        (Client.client_id == client_id)
    ).first()
    if not existing_client:
        return None, "Client not exists"

    # Sprawdzenie czy numer faktury istnieje już w bazie
=======
def add_invoice(user_id, client_id, invoice_number, issue_date, due_date, total_amount, status):
    """Tworzy nową fakturę"""
    
    #Sprawdzenie czy numer faktury istnieje juz w bazie
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
    existing_invoice = Invoice.query.filter(
        (Invoice.invoice_number == invoice_number)
    ).first()
    if existing_invoice:
        return None, "Invoice number exists"

<<<<<<< HEAD
    # Walidacja pozycji
    if not items_data or len(items_data) == 0:
        return None, "Invoice must have at least one item"

    try:
        # Utworzenie dokumentu
        doc = create_document(user_id, category='invoice', title=f'Faktura {invoice_number}')
        
        # Utworzenie obiektu faktury (bez total_amount - obliczy się automatycznie)
        new_invoice = Invoice(
            user_id=user_id,
            client_id=client_id,
            invoice_number=invoice_number,
            issue_date=issue_date,
            due_date=due_date,
            total_amount=0,  # Tymczasowo 0, obliczane później
            status=status,
            document_id=doc.document_id
        )

        # Dodanie pozycji do faktury
        for item_data in items_data:
            # Walidacja wymaganych danych pozycji
            if not all(key in item_data for key in ["description", "quantity", "unit_price"]):
                db.session.rollback()
                return None, "Invalid item data format - missing required fields"

            quantity = Decimal(str(item_data["quantity"]))
            unit_price = Decimal(str(item_data["unit_price"]))
            discount_percent = Decimal(str(item_data.get("discount_percent", 0)))
            
            # VAT może być null dla zwolnionych
            vat_rate = int(item_data["vat_rate"]) if item_data.get("vat_rate") is not None else None
            
            # Ryczałt (opcjonalny)
            ryczalt_rate = int(item_data["ryczalt_rate"]) if item_data.get("ryczalt_rate") is not None else None

            # Walidacja wartości
            if quantity <= 0:
                db.session.rollback()
                return None, "Quantity must be greater than 0"
            if unit_price < 0:
                db.session.rollback()
                return None, "Unit price cannot be negative"
            if discount_percent < 0 or discount_percent > 100:
                db.session.rollback()
                return None, "Discount percent must be between 0 and 100"
            if vat_rate is not None and (vat_rate < 0 or vat_rate > 100):
                db.session.rollback()
                return None, "VAT rate must be between 0 and 100"

            # Obliczenie kwot
            net_before_discount = quantity * unit_price
            discount_amount = net_before_discount * (discount_percent / Decimal(100))
            net_amount = net_before_discount - discount_amount
            
            # VAT
            if vat_rate is not None:
                vat_amount = net_amount * (Decimal(vat_rate) / Decimal(100))
            else:
                vat_amount = None
            
            gross_amount = net_amount + (vat_amount if vat_amount else Decimal(0))
            
            # Ryczałt (jeśli dotyczy)
            ryczalt_amount = None
            if ryczalt_rate is not None:
                ryczalt_amount = net_amount * (Decimal(ryczalt_rate) / Decimal(100))

            # Utworzenie pozycji
            item = InvoiceItem(
                description=item_data["description"],
                quantity=quantity,
                unit_price=unit_price,
                net_amount=net_amount,
                vat_rate=vat_rate,
                vat_amount=vat_amount,
                gross_amount=gross_amount,
                additional_description=item_data.get("additional_description"),
                unit=item_data.get("unit"),
                discount_percent=discount_percent,
                ryczalt_rate=ryczalt_rate,
                ryczalt_amount=ryczalt_amount
            )
            new_invoice.items.append(item)

        # Oblicz total_amount na podstawie pozycji
        new_invoice.calculate_totals()
        
        db.session.add(new_invoice)
        db.session.commit()

        return new_invoice, None

    except ValueError as e:
        db.session.rollback()
        return None, f"Invalid number format: {str(e)}"
    except Exception as e:
        db.session.rollback()
        return None, f"Error creating invoice: {str(e)}"


def update_invoice(invoice_id, logged_id, due_date=None, status=None, items_data=None):
    """
    Aktualizuje dane faktury i opcjonalnie jej pozycje
    
    items_data (opcjonalne): nowa lista pozycji faktury
    """
    
    invoice = Invoice.query.get(invoice_id)

    if not invoice:
        return None, "Faktura nie istnieje"

    logged_user = User.query.get(logged_id)
    if (logged_user.user_id != invoice.user_id) and (logged_user.role != "Admin"):
        return None, "Nie możesz edytować tej faktury!"
    
    try:
        # Aktualizacja podstawowych pól
        if due_date:
            invoice.due_date = due_date
        if status:
            invoice.status = status
        
        # Aktualizacja pozycji (jeśli przekazano)
        if items_data is not None:
            if len(items_data) == 0:
                return None, "Invoice must have at least one item"
            
            # Usuń stare pozycje (kaskadowo dzięki relationship)
            invoice.items.clear()
            
            # Dodaj nowe pozycje
            for item_data in items_data:
                if not all(key in item_data for key in ["description", "quantity", "unit_price"]):
                    db.session.rollback()
                    return None, "Invalid item data format - missing required fields"

                quantity = Decimal(str(item_data["quantity"]))
                unit_price = Decimal(str(item_data["unit_price"]))
                discount_percent = Decimal(str(item_data.get("discount_percent", 0)))
                
                vat_rate = int(item_data["vat_rate"]) if item_data.get("vat_rate") is not None else None
                ryczalt_rate = int(item_data["ryczalt_rate"]) if item_data.get("ryczalt_rate") is not None else None

                if quantity <= 0:
                    db.session.rollback()
                    return None, "Quantity must be greater than 0"
                if unit_price < 0:
                    db.session.rollback()
                    return None, "Unit price cannot be negative"
                if discount_percent < 0 or discount_percent > 100:
                    db.session.rollback()
                    return None, "Discount percent must be between 0 and 100"
                if vat_rate is not None and (vat_rate < 0 or vat_rate > 100):
                    db.session.rollback()
                    return None, "VAT rate must be between 0 and 100"

                # Obliczenia
                net_before_discount = quantity * unit_price
                discount_amount = net_before_discount * (discount_percent / Decimal(100))
                net_amount = net_before_discount - discount_amount
                
                if vat_rate is not None:
                    vat_amount = net_amount * (Decimal(vat_rate) / Decimal(100))
                else:
                    vat_amount = None
                
                gross_amount = net_amount + (vat_amount if vat_amount else Decimal(0))
                
                ryczalt_amount = None
                if ryczalt_rate is not None:
                    ryczalt_amount = net_amount * (Decimal(ryczalt_rate) / Decimal(100))

                item = InvoiceItem(
                    description=item_data["description"],
                    quantity=quantity,
                    unit_price=unit_price,
                    net_amount=net_amount,
                    vat_rate=vat_rate,
                    vat_amount=vat_amount,
                    gross_amount=gross_amount,
                    additional_description=item_data.get("additional_description"),
                    unit=item_data.get("unit"),
                    discount_percent=discount_percent,
                    ryczalt_rate=ryczalt_rate,
                    ryczalt_amount=ryczalt_amount
                )
                invoice.items.append(item)
            
            # Przelicz total_amount
            invoice.calculate_totals()
    
        db.session.commit()
        
        return invoice, None

    except ValueError as e:
        db.session.rollback()
        return None, f"Invalid number format: {str(e)}"
    except Exception as e:
        db.session.rollback()
        return None, f"Error updating invoice: {str(e)}"


def delete_invoice(invoice_id):
    """Usuwa fakturę (pozycje usuną się kaskadowo)"""
=======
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
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc

    invoice = Invoice.query.get(invoice_id)

    if not invoice:
        return None, "Faktura nie istnieje"

    db.session.delete(invoice)
    db.session.commit()

    return True, None