from flask import Blueprint, jsonify, request, send_file
from app.services.invoice_service import get_all_invoices, get_invoice, delete_invoice, add_invoice, update_invoice
from datetime import datetime
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.models.invoice import Invoice
import os


invoices_bp = Blueprint('invoices', __name__)

@invoices_bp.route('/get_all_invoices', methods=['GET'])
def get_invoices():
    """Zwraca listę faktur z bazy"""
    invoices = get_all_invoices()
    result = [{"id": i.invoice_id, "klient": i.client.name,  "number": i.invoice_number, "amount": i.total_amount, "created by": i.user.username} for i in invoices]
    return jsonify(result)

@invoices_bp.route('/get_invoice/<int:invoice_id>', methods=['GET'])
def get_invoice_endpoint(invoice_id):

    invoice, error = get_invoice(invoice_id)

    if error:
        return jsonify({"error": error}), 404

    result = {
        "id": invoice.invoice_id,
        "created by": invoice.user_id,
        "client": invoice.client.name,
        "nip": invoice.client.nip,
        "email": invoice.client.email,
        "address": invoice.client.address,
        "number": invoice.invoice_number,
        "issue_date": invoice.issue_date,
        "due_date": invoice.due_date,
        "amount": invoice.total_amount,
        "status": invoice.status
    }

    return jsonify(result)

@invoices_bp.route('/delete_invoice/<int:invoice_id>', methods=['DELETE'])
def delete_invoice_endpoint(invoice_id):

    success, error = delete_invoice(invoice_id)

    if error:
        return jsonify({"error": error}), 404

    return jsonify({"message": "Faktura usunięta pomyślnie"}), 200



@invoices_bp.route('/add_invoice', methods=['POST'])
def create_invoice():
    """Dodaje fakturę do bazy"""

    data = request.get_json()

    user_id = data.get("user_id")
    client_id = data.get("client_id")
    invoice_number = data.get("invoice_number")
    issue_date = datetime.strptime(data["issue_date"], "%Y-%m-%d").date() if data.get("issue_date") else None
    due_date = datetime.strptime(data["due_date"], "%Y-%m-%d").date() if data.get("due_date") else None
    total_amount = data.get("total_amount")
    status = data.get("status")

    missing_fields = []
    if not user_id:
        missing_fields.append("user_id")
    if not client_id:
        missing_fields.append("client_id")
    if not invoice_number:
        missing_fields.append("invoice_number")
    if not total_amount:
        missing_fields.append("total_amount")

    if missing_fields:
        return jsonify({
            "error": f"Brak wymaganych pól: {', '.join(missing_fields)}"
        }), 400

    
    invoice, error = add_invoice(user_id, client_id, invoice_number, issue_date, due_date, total_amount, status)

    if error:
        return jsonify({"error": error}), 409

    return jsonify({
        "message": "Dodano fakturę do bazy!",
        "invoice_id" : invoice.invoice_id,
        "number": invoice.invoice_number,
        "amount": invoice.total_amount
    }), 201

@invoices_bp.route('/update_invoice/<int:invoice_id>', methods=['PUT'])
def update_invoice_endpoint(invoice_id):
    """Aktualizuje dane faktury"""

    data = request.get_json()

    invoice, error = update_invoice(
    invoice_id,
    due_date = data.get("due_date"),
    total_amount = data.get("total_amount"),
    status = data.get("status"),
    
    )

    

    if error:
        return jsonify({"error": error}), 409

    return jsonify({"message": "Zaktualizowano dane faktury", "invoice": invoice.invoice_number}), 200
    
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