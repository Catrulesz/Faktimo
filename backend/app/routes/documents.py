from flask import Blueprint, jsonify, request
from app.services.document_service import get_all_documents, get_document, delete_document
from flask_jwt_extended import jwt_required
from app.utils.decorators import admin_required

documents_bp = Blueprint('documents', __name__)

@documents_bp.route('/documents', methods=['GET'])
def list_documents():
    """Zwraca listę dokumentów, opcjonalnie filtrowanych po kategorii"""
    category = request.args.get('category')  # np. ?category=invoice
    docs = get_all_documents(category=category)
    
    result = []
    for d in docs:
        result.append({
            "id": d.document_id,
            "title": d.title,
            "category": d.category,
            "user": d.user.username,
            "file_path": d.file_path,
            "extension": d.extension,
            "created_at": d.created_at
        })
    return jsonify(result)


@documents_bp.route('/documents/<int:document_id>', methods=['GET'])
def get_document_endpoint(document_id):
    """Zwraca pojedynczy dokument po ID"""
    doc, error = get_document(document_id)
    if error:
        return jsonify({"error": error}), 404

    result = {
        "id": doc.document_id,
        "title": doc.title,
        "category": doc.category,
        "user": doc.user.username,
        "file_path": doc.file_path,
        "extension": doc.extension,
        "created_at": doc.created_at
    }
    return jsonify(result)

@documents_bp.route('/delete_document/<int:document_id>', methods=['DELETE'])
@jwt_required()
@admin_required
def delete_document_endpoint(document_id):
    """
    Usuwa dokument (tylko admin).
    """
    success, error = delete_document(document_id)
    if error:
        return jsonify({"error": error}), 404

    return jsonify({"message": "Dokument usunięty pomyślnie"}), 200
