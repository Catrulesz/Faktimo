<<<<<<< HEAD
from flask import Blueprint, jsonify, request
from app.services.client_service import get_all_clients, add_client, update_client, delete_client
from flask_jwt_extended import jwt_required
from app.utils.decorators import admin_required
=======
# app/routes/clients.py
from flask import Blueprint, jsonify, request
from app.services.client_service import get_all_clients, add_client, update_client, delete_client, get_client_by_id
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.models.user import User
from app import db
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc

clients_bp = Blueprint('clients', __name__)

@clients_bp.route('/get_all_clients', methods=['GET'])
def get_clients():
<<<<<<< HEAD
    """Zwraca listę klientów z bazy"""
    clients = get_all_clients()
    result = [{"client_id": c.client_id, "name": c.name, "address": c.address, "email": c.email, "nip": c.nip, "phone": c.phone} for c in clients]
    return jsonify(result)

@clients_bp.route('/add_client', methods=['POST'])
def create_client():
    """Dodaje klienta do bazy"""

    data = request.get_json()

=======
    """Zwraca listę klientów z bazy (publiczne)"""
    clients = get_all_clients()
    result = [{
        "client_id": c.client_id,
        "name": c.name,
        "address": c.address,
        "nip": c.nip,
        "email": c.email,
        "phone": c.phone
    } for c in clients]
    return jsonify(result), 200

@clients_bp.route('/add_client', methods=['POST'])
@jwt_required()  # opcjonalnie wymagaj logowania
def create_client():
    """Dodaje klienta do bazy"""
    data = request.get_json() or {}
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
    name = data.get("name")
    address = data.get("address")
    nip = data.get("nip")
    email = data.get("email")
    phone = data.get("phone")

    if not name:
        return jsonify({"error": "Nazwisko klienta wymagane"}), 400

<<<<<<< HEAD
    
=======
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
    client, error = add_client(name, address, nip, email, phone)

    if error:
        return jsonify({"error": error}), 409

    return jsonify({
        "message": "Dodano klienta do bazy!",
<<<<<<< HEAD
        "name": client.name,
        "email": client.email
=======
        "client": {
            "client_id": client.client_id,
            "name": client.name,
            "email": client.email
        }
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
    }), 201

@clients_bp.route('/update_client/<int:client_id>', methods=['PUT'])
@jwt_required()
<<<<<<< HEAD
@admin_required
def update_client_endpoint(client_id):
    """Aktualizuje dane klienta"""

    data = request.get_json()

    client, error = update_client(
    client_id,
    name = data.get("name"),
    address = data.get("address"),
    nip = data.get("nip"),
    email = data.get("email"),
    phone = data.get("phone")
    )

    

    if error:
        return jsonify({"error": error}), 409

    return jsonify({"message": "Zaktualizowano dane klienta", "client": client.name}), 200
=======
def update_client_endpoint(client_id):
    """Aktualizuje dane klienta"""
    # opcjonalnie: sprawdź czy użytkownik ma prawo edytować (np. rola)
    # user_id = get_jwt_identity()
    # user = User.query.get(user_id)
    # if user.role != 'admin': return jsonify({"error": "Forbidden"}), 403

    data = request.get_json() or {}

    client, error = update_client(
        client_id,
        name = data.get("name"),
        address = data.get("address"),
        nip = data.get("nip"),
        email = data.get("email"),
        phone = data.get("phone")
    )

    if error:
        return jsonify({"error": error}), 409

    return jsonify({"message": "Zaktualizowano dane klienta", "client": {
        "client_id": client.client_id,
        "name": client.name,
        "address": client.address,
        "nip": client.nip,
        "email": client.email,
        "phone": client.phone
    }}), 200
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc


@clients_bp.route('/delete_client/<int:client_id>', methods=['DELETE'])
@jwt_required()
<<<<<<< HEAD
@admin_required
def delete_client_endpoint(client_id):
    """Usuwa klienta z bazy"""
=======
def delete_client_endpoint(client_id):
    """Usuwa klienta z bazy (tylko admin rekomendowane)"""

    # opcjonalna kontrola roli:
    # user_id = get_jwt_identity()
    # user = User.query.get(user_id)
    # if user.role != 'admin':
    #     return jsonify({"error": "Brak uprawnień"}), 403

>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
    success, error = delete_client(client_id)

    if error:
        return jsonify({"error": error}), 404

<<<<<<< HEAD
    return jsonify({"message": "Klient usunięty pomyślnie"}), 200
=======
    return jsonify({"message": "Klient usunięty pomyślnie"}), 200

@clients_bp.route('/get_client/<int:client_id>', methods=['GET'])
def get_client_endpoint(client_id):
    client = get_client_by_id(client_id)
    if not client:
        return jsonify({"error": "Not found"}), 404
    return jsonify({
        "client_id": client.client_id,
        "name": client.name,
        "address": client.address,
        "nip": client.nip,
        "email": client.email,
        "phone": client.phone
    }), 200
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
