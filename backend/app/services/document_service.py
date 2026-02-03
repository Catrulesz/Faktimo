<<<<<<< HEAD
from app.models.document import Document
from app import db
from datetime import datetime

def create_document(user_id, category, title,  file_path=None, extension=None):
    """
    Tworzy dokument powiązany z fakturą lub raportem.
    """
=======
from datetime import datetime
from app import db
from app.models import Document

def create_document(user_id, category, title, file_path=None, extension=None):
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
    new_doc = Document(
        user_id=user_id,
        category=category,
        title=title,
        file_path=file_path,
        extension=extension,
        created_at=datetime.utcnow()
    )

    db.session.add(new_doc)
<<<<<<< HEAD
    #db.session.commit()

    return new_doc

def get_all_documents(category=None):
    """Zwraca wszystkie dokumenty z bazy"""
    query = Document.query
    if category:
        query = query.filter(Document.category == category)
=======
    return new_doc

def get_all_documents_for_user(user_id):
    """Zwraca dokumenty przypisane do danego użytkownika"""
    return Document.query.filter_by(user_id=user_id).all()


def get_all_documents(user_id=None):
    """Zwraca wszystkie dokumenty, opcjonalnie dla danego usera"""
    query = Document.query
    if user_id:
        query = query.filter_by(user_id=user_id)
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
    return query.all()


def get_document(document_id):
<<<<<<< HEAD
    """Zwraca pojedynczy dokument po ID"""
    doc = Document.query.filter(Document.document_id == document_id).first()
=======
    doc = Document.query.filter_by(document_id=document_id).first()
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
    if not doc:
        return None, "Document doesn't exist"
    return doc, None

def delete_document(document_id):
<<<<<<< HEAD
    
=======
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
    document = Document.query.get(document_id)
    if not document:
        return None, "Document doesn't exist"

    db.session.delete(document)
    db.session.commit()
<<<<<<< HEAD
    return True, None
=======
    return True, None
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
