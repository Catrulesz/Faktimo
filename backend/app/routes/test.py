from flask import Blueprint, jsonify

test_bp = Blueprint('test', __name__)

@test_bp.route('/test_pong')
def ping():
    return jsonify({"message": "pong"})
    
