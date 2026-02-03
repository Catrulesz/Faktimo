<<<<<<< HEAD
from flask import Blueprint, jsonify, request
from app.services.invoice_service import get_all_invoices, get_invoice, delete_invoice, add_invoice, update_invoice
from datetime import datetime
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.utils.decorators import admin_required
from flask import send_file, render_template
from app.services.pdf_service import generate_pdf_from_html
=======
from flask import Blueprint, jsonify, request, send_file
from app.services.invoice_service import get_all_invoices, get_invoice, delete_invoice, add_invoice, update_invoice
from datetime import datetime
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.models.invoice import Invoice
import os

>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc

invoices_bp = Blueprint('invoices', __name__)

@invoices_bp.route('/get_all_invoices', methods=['GET'])
def get_invoices():
    """Zwraca listę faktur z bazy"""
    invoices = get_all_invoices()
<<<<<<< HEAD
    result = [{"id": i.invoice_id, "client": i.client.name,  "number": i.invoice_number, "amount": i.total_amount, "created_by": i.user.username} for i in invoices]
=======
    result = [{"id": i.invoice_id, "klient": i.client.name,  "number": i.invoice_number, "amount": i.total_amount, "created by": i.user.username} for i in invoices]
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
    return jsonify(result)

@invoices_bp.route('/get_invoice/<int:invoice_id>', methods=['GET'])
def get_invoice_endpoint(invoice_id):

    invoice, error = get_invoice(invoice_id)

    if error:
        return jsonify({"error": error}), 404

    result = {
        "id": invoice.invoice_id,
<<<<<<< HEAD
        "created_by": invoice.user.username,
=======
        "created by": invoice.user_id,
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
        "client": invoice.client.name,
        "nip": invoice.client.nip,
        "email": invoice.client.email,
        "address": invoice.client.address,
        "number": invoice.invoice_number,
        "issue_date": invoice.issue_date,
        "due_date": invoice.due_date,
        "amount": invoice.total_amount,
<<<<<<< HEAD
        "status": invoice.status,
        "items": [
            {
                "item_id": i.item_id,
                "description": i.description,
                "quantity": float(i.quantity),
                "unit_price": float(i.unit_price),
                "net_amount": float(i.net_amount),
                "vat_rate": i.vat_rate,  # Może być None
                "vat_amount": float(i.vat_amount) if i.vat_amount is not None else None,  # ← POPRAWKA
                "gross_amount": float(i.gross_amount),
                # Dodatkowe pola:
                "additional_description": i.additional_description,
                "unit": i.unit,
                "discount_percent": float(i.discount_percent) if i.discount_percent is not None else 0,
                "ryczalt_rate": i.ryczalt_rate,  # Może być None
                "ryczalt_amount": float(i.ryczalt_amount) if i.ryczalt_amount is not None else None  # ← POPRAWKA
            } for i in invoice.items
        ]
=======
        "status": invoice.status
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
    }

    return jsonify(result)

@invoices_bp.route('/delete_invoice/<int:invoice_id>', methods=['DELETE'])
<<<<<<< HEAD
@jwt_required()
@admin_required
=======
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
def delete_invoice_endpoint(invoice_id):

    success, error = delete_invoice(invoice_id)

    if error:
        return jsonify({"error": error}), 404

    return jsonify({"message": "Faktura usunięta pomyślnie"}), 200



@invoices_bp.route('/add_invoice', methods=['POST'])
<<<<<<< HEAD
@jwt_required()
def create_invoice():
    """Dodaje fakturę z pozycjami do bazy"""

    user_id = get_jwt_identity()
    data = request.get_json()

=======
def create_invoice():
    """Dodaje fakturę do bazy"""

    data = request.get_json()

    user_id = data.get("user_id")
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
    client_id = data.get("client_id")
    invoice_number = data.get("invoice_number")
    issue_date = datetime.strptime(data["issue_date"], "%Y-%m-%d").date() if data.get("issue_date") else None
    due_date = datetime.strptime(data["due_date"], "%Y-%m-%d").date() if data.get("due_date") else None
<<<<<<< HEAD
    status = data.get("status", "draft")
    items_data = data.get("items", [])  # ← NOWE: pozycje faktury

    # Walidacja
    missing_fields = []
=======
    total_amount = data.get("total_amount")
    status = data.get("status")

    missing_fields = []
    if not user_id:
        missing_fields.append("user_id")
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
    if not client_id:
        missing_fields.append("client_id")
    if not invoice_number:
        missing_fields.append("invoice_number")
<<<<<<< HEAD
    if not items_data:
        missing_fields.append("items")
=======
    if not total_amount:
        missing_fields.append("total_amount")
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc

    if missing_fields:
        return jsonify({
            "error": f"Brak wymaganych pól: {', '.join(missing_fields)}"
        }), 400

<<<<<<< HEAD
    # Przekaż items_data do service
    invoice, error = add_invoice(
        user_id, 
        client_id, 
        invoice_number, 
        issue_date, 
        due_date, 
        status,
        items_data  # ← NOWE
    )
=======
    
    invoice, error = add_invoice(user_id, client_id, invoice_number, issue_date, due_date, total_amount, status)
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc

    if error:
        return jsonify({"error": error}), 409

    return jsonify({
        "message": "Dodano fakturę do bazy!",
<<<<<<< HEAD
        "invoice_id": invoice.invoice_id,
        "number": invoice.invoice_number,
        "amount": float(invoice.total_amount),
        "items_count": len(invoice.items)
    }), 201
    
@invoices_bp.route('/update_invoice/<int:invoice_id>', methods=['PUT'])
@jwt_required()
def update_invoice_endpoint(invoice_id):
    """Aktualizuje dane faktury"""

    logged_in_id = get_jwt_identity()
=======
        "invoice_id" : invoice.invoice_id,
        "number": invoice.invoice_number,
        "amount": invoice.total_amount
    }), 201

@invoices_bp.route('/update_invoice/<int:invoice_id>', methods=['PUT'])
def update_invoice_endpoint(invoice_id):
    """Aktualizuje dane faktury"""

>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
    data = request.get_json()

    invoice, error = update_invoice(
    invoice_id,
<<<<<<< HEAD
    logged_in_id,
    due_date = data.get("due_date"),
    total_amount = data.get("total_amount"),
    status = data.get("status"),
    items_data=data.get("items")
=======
    due_date = data.get("due_date"),
    total_amount = data.get("total_amount"),
    status = data.get("status"),
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
    
    )

    

    if error:
        return jsonify({"error": error}), 409

    return jsonify({"message": "Zaktualizowano dane faktury", "invoice": invoice.invoice_number}), 200
<<<<<<< HEAD


@invoices_bp.route('/<int:invoice_id>/pdf', methods=['GET'])
def get_invoice_pdf(invoice_id):

    invoice, error = get_invoice(invoice_id)
    if error:
        return jsonify({"error": error}), 404

    html = render_template(
        "pdf_templates/invoice.html",
        invoice=invoice
    )

    pdf = generate_pdf_from_html(html)

    return send_file(
        pdf,
        mimetype="application/pdf",
        as_attachment=True,
        download_name=f"invoice_{invoice_id}.pdf"
    )
=======
    
@invoices_bp.route('/download_invoice/<int:invoice_id>', methods=['GET'])
def download_invoice(invoice_id):
    """
    Pobiera plik faktury i otwiera go w przeglądarce (PDF, PNG, JPG).
    Tymczasowo bez tokena.
    """
    # Pobranie faktury z bazy
    invoice = Invoice.query.filter_by(invoice_id=invoice_id).first()
    if not invoice:
        return jsonify({"error": "Faktura nie istnieje"}), 404

    if not invoice.document or not invoice.document.file_path:
        return jsonify({"error": "Brak pliku faktury"}), 404

    file_path = invoice.document.file_path

    if not os.path.exists(file_path):
        return jsonify({"error": "Plik fizycznie nie istnieje"}), 404

    # Otwiera plik w przeglądarce zamiast wymuszać pobieranie
    return send_file(file_path, as_attachment=False)
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
