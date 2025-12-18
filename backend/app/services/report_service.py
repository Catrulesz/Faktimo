from app.models.report import Report
from app.models.invoice import Invoice
from app import db
from sqlalchemy import and_
from app.services.document_service import create_document


def get_all_reports():
    """Zwraca listę wszystkich raportów z bazy"""
    return Report.query.all()


def get_report(report_id):

    report = Report.query.filter(Report.report_id == report_id).first()
    if not report:
        return None, "Report doesn't exist"

    return report, None


def generate_report(period_start, period_end, user_id):
    """Generuje raport dla wskazanego okresu. 
       Jeśli raport dla tego okresu istnieje to zostaje zastąpiony nowym."""
    
    # Sprawdzanie czy raport dla danego okresu juz istnieje
    existing_report = Report.query.filter(
        and_(
            Report.period_start == period_start,
            Report.period_end == period_end
        )
    ).first()

    # Jeśli istnieje, usuwamy i generujemy ponownie
    if existing_report:
        db.session.delete(existing_report)
        db.session.commit()

    # Pobranie wszystkich faktur w okresie
    invoices = Invoice.query.filter(
        and_(
            Invoice.issue_date >= period_start,
            Invoice.issue_date <= period_end
        )
    ).all()

    # Jeśli nie ma faktur — total = 0
    total_income = sum([float(inv.total_amount) for inv in invoices]) if invoices else 0
    total_vat = total_income * 0.23

    doc = create_document(user_id, category='report', title=f"Raport {period_start} - {period_end}")
    
    new_report = Report(
        user_id=user_id,
        period_start=period_start,
        period_end=period_end,
        total_income=total_income,
        total_vat=total_vat,
        document_id=doc.document_id
    )

    db.session.add(new_report)
    db.session.commit()

    

    return new_report, None



def delete_report(report_id):

    report = Report.query.get(report_id)

    if not report:
        return None, "Report doesn't exist"

    db.session.delete(report)
    db.session.commit()

    return True, None