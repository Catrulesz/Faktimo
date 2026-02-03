from app.models.document import Document
from app import db
from datetime import datetime

def create_document(user_id, category, title,  file_path=None, extension=None):
    """
    Tworzy dokument powiązany z fakturą lub raportem.
    """
    new_doc = Document(
        user_id=user_id,
        category=category,
        title=title,
        file_path=file_path,
        extension=extension,
        created_at=datetime.utcnow()
    )

    db.session.add(new_doc)
    #db.session.commit()

    return new_doc

def get_all_documents(category=None):
    """Zwraca wszystkie dokumenty z bazy"""
    query = Document.query
    if category:
        query = query.filter(Document.category == category)
    return query.all()


def get_document(document_id):
    """Zwraca pojedynczy dokument po ID"""
    doc = Document.query.filter(Document.document_id == document_id).first()
    if not doc:
        return None, "Document doesn't exist"
    return doc, None

def delete_document(document_id):
    
    document = Document.query.get(document_id)
    if not document:
        return None, "Document doesn't exist"

    db.session.delete(document)
    db.session.commit()
    return True, None
