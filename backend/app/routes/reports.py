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

    report, error = get_report(report_id)

    if error:
        return jsonify({"error": error}), 404

    result = {
        "id": report.report_id,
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

    
    missing = []
    if not period_start:
        missing.append("period_start")
    if not period_end:
        missing.append("period_end")
    if not user_id:
        missing.append("user_id")

    if missing:
        return jsonify({"error": f"Brak wymaganych pól: {', '.join(missing)}"}), 400

    # generowanie raportu
    report, error = generate_report(period_start, period_end, user_id)

    if error:
        return jsonify({"error": error}), 400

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

    success, error = delete_report(report_id)

    if error:
        return jsonify({"error": error}), 404

    return jsonify({"message": "Raport usunięty pomyślnie"}), 200