<<<<<<< HEAD
from flask import Blueprint, jsonify, request, send_file, render_template
from app.services.report_service import (
    get_all_reports, 
    delete_report, 
    get_report, 
    generate_report,
    get_report_with_invoices
)
from datetime import datetime
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.utils.decorators import admin_required
from app.services.pdf_service import generate_pdf_from_html

reports_bp = Blueprint('reports', __name__)


@reports_bp.route('/get_all_reports', methods=['GET'])
@jwt_required()  # ← DODANE: wymaga logowania
def get_reports():
    """Zwraca listę raportów z bazy"""
    reports = get_all_reports()
    result = [
        {
            "id": r.report_id, 
            "period_start": r.period_start.isoformat(),  # ← POPRAWIONE: konwersja na string
            "period_end": r.period_end.isoformat(),  # ← POPRAWIONE: konwersja na string
            "total": float(r.total_income), 
            "vat": float(r.total_vat),  # ← DODANE
            "created_by": r.user.username,
            "generated_at": r.generated_at.isoformat()  # ← DODANE
        } for r in reports
    ]
    return jsonify(result), 200


@reports_bp.route('/get_report/<int:report_id>', methods=['GET'])
@jwt_required()  # ← DODANE: wymaga logowania
def get_report_endpoint(report_id):
    """Pobiera szczegóły raportu"""
=======
from flask import Blueprint, jsonify, request
from app.services.report_service import get_all_reports, delete_report, get_report, generate_report
from datetime import datetime
reports_bp = Blueprint('reports', __name__)

@reports_bp.route('/get_all_reports', methods=['GET'])
def get_reports():
    """Zwraca listę raportów z bazy"""
    reports = get_all_reports()
    result = [{"id": r.report_id, "period start": r.period_start, "period end": r.period_end, "total": r.total_income, "created by": r.user.username} for r in reports]
    return jsonify(result)


@reports_bp.route('/get_report/<int:report_id>', methods=['GET'])
def get_report_endpoint(report_id):

>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
    report, error = get_report(report_id)

    if error:
        return jsonify({"error": error}), 404

    result = {
        "id": report.report_id,
<<<<<<< HEAD
        "created_by": report.user.username,
        "period_start": report.period_start.isoformat(),
        "period_end": report.period_end.isoformat(),
        "total": float(report.total_income),
        "vat": float(report.total_vat),
        "date_of_generate": report.generated_at.isoformat()
    }

    return jsonify(result), 200


@reports_bp.route('/get_report_details/<int:report_id>', methods=['GET'])
@jwt_required()
def get_report_details_endpoint(report_id):
    """Pobiera raport wraz z listą faktur"""
    result, error = get_report_with_invoices(report_id)
    
    if error:
        return jsonify({"error": error}), 404
    
    report = result['report']
    invoices = result['invoices']
    
    return jsonify({
        "report": {
            "id": report.report_id,
            "period_start": report.period_start.isoformat(),
            "period_end": report.period_end.isoformat(),
            "total_income": float(report.total_income),
            "total_vat": float(report.total_vat),
            "generated_at": report.generated_at.isoformat(),
            "created_by": report.user.username
        },
        "invoices": [
            {
                "id": inv.invoice_id,
                "number": inv.invoice_number,
                "issue_date": inv.issue_date.isoformat(),
                "client": inv.client.name,
                "total_amount": float(inv.total_amount),
                "status": inv.status
            } for inv in invoices
        ]
    }), 200


@reports_bp.route('/generate_report', methods=['POST'])
@jwt_required()
def generate_report_endpoint():
    """Generuje lub ponownie generuje raport finansowy"""
    user_id = get_jwt_identity()
    data = request.get_json()

    period_start = data.get("period_start")
    period_end = data.get("period_end")
    
    # Walidacja
=======
        "created by": report.user.username,
        "period start": report.period_start,
        "period end": report.period_end,
        "total": report.total_income,
        "vat": report.total_vat,
        "date of generate": report.generated_at
    }

    return jsonify(result)



@reports_bp.route('/generate_report', methods=['POST'])
def generate_report_endpoint():
    """Generuje lub ponownie generuje raport finansowy"""

    data = request.get_json()

    period_start = datetime.strptime(data["period_start"], "%Y-%m-%d").date()
    period_end = datetime.strptime(data["period_end"], "%Y-%m-%d").date()
    user_id = data.get("user_id")

    
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
    missing = []
    if not period_start:
        missing.append("period_start")
    if not period_end:
        missing.append("period_end")
<<<<<<< HEAD
    
    if missing:
        return jsonify({"error": f"Brak wymaganych pól: {', '.join(missing)}"}), 400

    # Parsowanie dat
    try:
        period_start = datetime.strptime(period_start, "%Y-%m-%d").date()
        period_end = datetime.strptime(period_end, "%Y-%m-%d").date()
    except ValueError:
        return jsonify({"error": "Invalid date format. Use YYYY-MM-DD"}), 400

    # Generowanie raportu
    report, replaced, error = generate_report(period_start, period_end, user_id)
=======
    if not user_id:
        missing.append("user_id")

    if missing:
        return jsonify({"error": f"Brak wymaganych pól: {', '.join(missing)}"}), 400

    # generowanie raportu
    report, error = generate_report(period_start, period_end, user_id)
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc

    if error:
        return jsonify({"error": error}), 400

<<<<<<< HEAD
    msg = "Raport wygenerowany pomyślnie"
    if replaced:
        msg = "Raport ponownie wygenerowany (nadpisano istniejący)"

    return jsonify({
        "message": msg,
        "report_id": report.report_id,
        "period_start": report.period_start.isoformat(),
        "period_end": report.period_end.isoformat(),
        "total_income": float(report.total_income),
        "total_vat": float(report.total_vat)
    }), 201


@reports_bp.route('/delete_report/<int:report_id>', methods=['DELETE'])
@jwt_required()
@admin_required
def delete_report_endpoint(report_id):
    """Usuwa raport (tylko admin)"""
=======
    return jsonify({
        "message": "Raport wygenerowany pomyślnie",
        "report_id": report.report_id,
        "period_start": report.period_start,
        "period_end": report.period_end,
        "total_income": report.total_income,
        "total_vat": report.total_vat
    }), 201



@reports_bp.route('/delete_report/<int:report_id>', methods=['DELETE'])
def delete_report_endpoint(report_id):

>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
    success, error = delete_report(report_id)

    if error:
        return jsonify({"error": error}), 404

<<<<<<< HEAD
    return jsonify({"message": "Raport usunięty pomyślnie"}), 200


@reports_bp.route('/<int:report_id>/pdf', methods=['GET'])
@jwt_required()  # ← DODANE: wymaga logowania
def get_report_pdf(report_id):
    """Generuje PDF raportu"""
    # Pobierz raport z fakturami
    result, error = get_report_with_invoices(report_id)
    
    if error:
        return jsonify({"error": error}), 404
    
    report = result['report']
    invoices = result['invoices']

    # Renderuj HTML
    html = render_template(
        "pdf_templates/report.html",
        report=report,
        invoices=invoices  # ← DODANE: przekaż faktury do template
    )

    # Generuj PDF
    pdf = generate_pdf_from_html(html)

    return send_file(
        pdf,
        mimetype="application/pdf",
        as_attachment=True,
        download_name=f"raport_{report.period_start}_{report.period_end}.pdf"
    )
=======
    return jsonify({"message": "Raport usunięty pomyślnie"}), 200
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
