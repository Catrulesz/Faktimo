from app.models.report import Report
from app.models.invoice import Invoice
<<<<<<< HEAD
from app.models.invoice_item import InvoiceItem
from app.models.user import User
from app import db
from sqlalchemy import and_
from app.services.document_service import create_document
from decimal import Decimal
=======
from app import db
from sqlalchemy import and_
from app.services.document_service import create_document
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc


def get_all_reports():
    """Zwraca listę wszystkich raportów z bazy"""
    return Report.query.all()


def get_report(report_id):
<<<<<<< HEAD
    """Pobiera raport po ID"""
    report = Report.query.filter(Report.report_id == report_id).first()
    if not report:
        return None, "Report doesn't exist"
=======

    report = Report.query.filter(Report.report_id == report_id).first()
    if not report:
        return None, "Report doesn't exist"

>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
    return report, None


def generate_report(period_start, period_end, user_id):
<<<<<<< HEAD
    """
    Generuje raport dla wskazanego okresu. 
    Jeśli raport dla tego okresu istnieje to zostaje zastąpiony nowym.
    
    Returns:
        (report, replaced, error)
    """
    
    existing_user = User.query.get(user_id)
    if not existing_user:
        return None, False, "User does not exist"

    # Walidacja dat
    if period_start > period_end:
        return None, False, "Period start date must be before end date"

    # Sprawdzanie czy raport dla danego okresu już istnieje
    existing_report = Report.query.filter(
        and_(
            Report.period_start == period_start,
            Report.period_end == period_end,
            Report.user_id == user_id  # ← DODANE: sprawdź dla tego użytkownika
        )
    ).first()

    replaced = existing_report is not None

    # Jeśli istnieje, usuwamy i generujemy ponownie
    if replaced:
        db.session.delete(existing_report)
        db.session.commit()

    try:
        # Pobranie wszystkich faktur w okresie dla tego użytkownika
        invoices = Invoice.query.filter(
            and_(
                Invoice.user_id == user_id,  # ← DODANE: tylko faktury użytkownika
                Invoice.issue_date >= period_start,
                Invoice.issue_date <= period_end,
                Invoice.status.in_(['sent', 'paid'])  # ← DODANE: tylko wysłane i opłacone
            )
        ).all()

        # ⬇️ POPRAWIONE: Obliczanie total_income i total_vat
        total_income = Decimal(0)
        total_vat = Decimal(0)
        
        for invoice in invoices:
            total_income += Decimal(str(invoice.total_amount))
            
            # Oblicz VAT z pozycji faktury (prawdziwy VAT, nie 23% od wszystkiego)
            for item in invoice.items:
                if item.vat_amount:
                    total_vat += Decimal(str(item.vat_amount))

        # Jeśli nie ma faktur, zwróć błąd
        if not invoices:
            return None, False, "No invoices found for this period"

        # Utwórz dokument
        doc = create_document(
            user_id, 
            category='report', 
            title=f"Raport {period_start} - {period_end}"
        )
        
        # Utwórz raport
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

        return new_report, replaced, None

    except Exception as e:
        db.session.rollback()
        return None, False, f"Error generating report: {str(e)}"


def delete_report(report_id):
    """Usuwa raport"""
=======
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

>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
    report = Report.query.get(report_id)

    if not report:
        return None, "Report doesn't exist"

<<<<<<< HEAD
    try:
        db.session.delete(report)
        db.session.commit()
        return True, None
    except Exception as e:
        db.session.rollback()
        return None, f"Error deleting report: {str(e)}"


def get_report_with_invoices(report_id):
    """
    Pobiera raport wraz z listą faktur z tego okresu
    """
    report = Report.query.get(report_id)
    
    if not report:
        return None, "Report doesn't exist"
    
    # Pobierz faktury z tego okresu
    invoices = Invoice.query.filter(
        and_(
            Invoice.user_id == report.user_id,
            Invoice.issue_date >= report.period_start,
            Invoice.issue_date <= report.period_end,
            Invoice.status.in_(['sent', 'paid'])
        )
    ).all()
    
    return {
        'report': report,
        'invoices': invoices
    }, None
=======
    db.session.delete(report)
    db.session.commit()

    return True, None
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
