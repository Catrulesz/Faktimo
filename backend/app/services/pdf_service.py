from xhtml2pdf import pisa
import io

def generate_pdf_from_html(html: str):
    pdf_io = io.BytesIO()
    pisa.CreatePDF(
        src=html,
        dest=pdf_io
    )
    pdf_io.seek(0)
    return pdf_io