from datetime import datetime
from app import db
from app.models import Document

def create_document(user_id, category, title, file_path=None, extension=None):
    new_doc = Document(
        user_id=user_id,
        category=category,
        title=title,
        file_path=file_path,
        extension=extension,
        created_at=datetime.utcnow()
    )

    db.session.add(new_doc)
    return new_doc

def get_all_documents_for_user(user_id):
    """Zwraca dokumenty przypisane do danego użytkownika"""
    return Document.query.filter_by(user_id=user_id).all()


def get_all_documents(user_id=None):
    """Zwraca wszystkie dokumenty, opcjonalnie dla danego usera"""
    query = Document.query
    if user_id:
        query = query.filter_by(user_id=user_id)
    return query.all()


def get_document(document_id):
    doc = Document.query.filter_by(document_id=document_id).first()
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
