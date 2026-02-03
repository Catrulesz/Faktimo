from functools import wraps
from flask import jsonify
from flask_jwt_extended import verify_jwt_in_request, get_jwt

def admin_required(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        # Sprawdź poprawność tokena (wyrzuci 401, jeśli brak/nieprawidłowy)
        verify_jwt_in_request()
        claims = get_jwt()
        role = claims.get("role", "").lower()
        if role != "admin":
            return jsonify({"error": "Brak uprawnień (wymagany admin)"}), 403
        return fn(*args, **kwargs)
    return wrapper