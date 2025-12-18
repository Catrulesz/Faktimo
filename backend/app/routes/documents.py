# app/routes/documents.py
from flask import Blueprint, jsonify, request, send_file
from flask_jwt_extended import jwt_required, get_jwt_identity
from werkzeug.utils import secure_filename
from app.models.document import Document
from app.models.user import User
from app import db
from datetime import datetime
import os

documents_bp = Blueprint('documents', __name__)

UPLOAD_FOLDER = "uploaded_documents"
ALLOWED_EXT = {"pdf", "png", "jpg", "jpeg"}

def allowed_file(filename):
    return "." in filename and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXT

# GET /documents -> zwróci listę dokumentów zalogowanego usera
@documents_bp.route('/', methods=['GET'])
@jwt_required()
def list_documents():
    user_id = get_jwt_identity()
    print("User ID z tokena:", user_id)  # debug
    docs = get_all_documents_for_user(user_id)
    result = [{
        "id": d.document_id,
        "title": d.title,
        "category": d.category,
        "user": d.user.username,
        "file_path": d.file_path,
        "extension": d.extension,
        "created_at": d.created_at
    } for d in docs]
    return jsonify(result), 200



# Pobranie pojedynczego dokumentu
@documents_bp.route('/<int:document_id>', methods=['GET'])
@jwt_required()
def get_document_endpoint(document_id):
    user_id = get_jwt_identity()
    doc = Document.query.filter_by(document_id=document_id, user_id=user_id).first()
    if not doc:
        return jsonify({"error": "Dokument nie istnieje lub brak dostępu"}), 404
    return jsonify({
        "id": doc.document_id,
        "title": doc.title,
        "category": doc.category,
        "user": doc.user.username,
        "file_path": doc.file_path,
        "extension": doc.extension,
        "created_at": doc.created_at
    }), 200


# Usuwanie dokumentu (przykład: tylko admin)
@documents_bp.route('/<int:document_id>', methods=['DELETE'])
@jwt_required()
def delete_document_endpoint(document_id):
    user_id = get_jwt_identity()
    # Pobranie dokumentu
    doc = Document.query.get(document_id)
    if not doc:
        return jsonify({"error": "Dokument nie istnieje"}), 404

    # Sprawdzenie uprawnień (np. tylko admin lub właściciel)
    user = User.query.get(user_id)
    if user.role != "admin" and doc.user_id != user_id:
        return jsonify({"error": "Brak uprawnień"}), 403

    # Usunięcie pliku fizycznego
    if doc.file_path and os.path.exists(doc.file_path):
        os.remove(doc.file_path)

    db.session.delete(doc)
    db.session.commit()
    return jsonify({"message": "Dokument usunięty"}), 200

@documents_bp.route('/download/<int:document_id>', methods=['GET'])
@jwt_required()
def download_document(document_id):
    user_id = get_jwt_identity()
    doc = Document.query.filter_by(document_id=document_id, user_id=user_id).first()
    if not doc or not doc.file_path or not os.path.exists(doc.file_path):
        return jsonify({"error": "Plik nie istnieje lub brak dostępu"}), 404
    return send_file(doc.file_path, as_attachment=True)
