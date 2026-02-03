from flask import Blueprint, request, jsonify
from app.extensions import db
from app.models.invoice_item import InvoiceItem

invoice_items_bp = Blueprint("invoice_items", __name__, url_prefix="/invoice_items")

# Dodanie pozycji
@invoice_items_bp.route("/", methods=["POST"])
def add_item():
    data = request.json

    quantity = float(data["quantity"])
    unit_price = float(data["unit_price"])
    vat_rate = int(data.get("vat_rate", 0))  # ← Dodaj default
    discount_percent = float(data.get("discount_percent", 0))

    # Obliczenia z uwzględnieniem rabatu
    net_before_discount = quantity * unit_price
    discount_amount = net_before_discount * (discount_percent / 100)
    net_amount = net_before_discount - discount_amount
    
    vat_amount = net_amount * (vat_rate / 100) if vat_rate else 0
    gross_amount = net_amount + vat_amount

    item = InvoiceItem(
        invoice_id=data["invoice_id"],
        description=data["description"],
        quantity=quantity,
        unit_price=unit_price,
        net_amount=net_amount,
        vat_rate=vat_rate,
        vat_amount=vat_amount,
        gross_amount=gross_amount,
        # Dodatkowe pola:
        additional_description=data.get("additional_description"),
        unit=data.get("unit"),
        discount_percent=discount_percent,
        ryczalt_rate=data.get("ryczalt_rate"),
        ryczalt_amount=data.get("ryczalt_amount")
    )
    db.session.add(item)
    db.session.commit()

    return jsonify({"message": "Item added", "item_id": item.item_id}), 201

# Pobranie pozycji dla faktury
@invoice_items_bp.route("/<int:invoice_id>", methods=["GET"])
def get_items(invoice_id):
    items = InvoiceItem.query.filter_by(invoice_id=invoice_id).all()
    return jsonify([
        {
            "item_id": i.item_id,
            "description": i.description,
            "quantity": float(i.quantity),
            "unit_price": float(i.unit_price),
            "net_amount": float(i.net_amount),
            "vat_rate": i.vat_rate,
            "vat_amount": float(i.vat_amount) if i.vat_amount else 0,
            "gross_amount": float(i.gross_amount),
            "additional_description": i.additional_description,
            "unit": i.unit,
            "discount_percent": float(i.discount_percent) if i.discount_percent else 0,
            "ryczalt_rate": i.ryczalt_rate,
            "ryczalt_amount": float(i.ryczalt_amount) if i.ryczalt_amount else 0
        } for i in items
    ])

# Aktualizacja pozycji
@invoice_items_bp.route("/<int:item_id>", methods=["PUT"])
def update_item(item_id):
    item = InvoiceItem.query.get_or_404(item_id)
    data = request.json

    quantity = float(data.get("quantity", item.quantity))
    unit_price = float(data.get("unit_price", item.unit_price))
    vat_rate = int(data.get("vat_rate", item.vat_rate or 0))
    discount_percent = float(data.get("discount_percent", item.discount_percent or 0))

    # Przelicz wartości
    net_before_discount = quantity * unit_price
    discount_amount = net_before_discount * (discount_percent / 100)
    net_amount = net_before_discount - discount_amount
    vat_amount = net_amount * (vat_rate / 100) if vat_rate else 0
    gross_amount = net_amount + vat_amount

    # Aktualizuj
    item.description = data.get("description", item.description)
    item.quantity = quantity
    item.unit_price = unit_price
    item.net_amount = net_amount
    item.vat_rate = vat_rate
    item.vat_amount = vat_amount
    item.gross_amount = gross_amount
    item.discount_percent = discount_percent
    item.additional_description = data.get("additional_description", item.additional_description)
    item.unit = data.get("unit", item.unit)

    db.session.commit()
    
    # Przelicz total faktury
    item.invoice.calculate_totals()
    db.session.commit()

    return jsonify({"message": "Item updated"}), 200


# Usunięcie pozycji
@invoice_items_bp.route("/<int:item_id>", methods=["DELETE"])
def delete_item(item_id):
    item = InvoiceItem.query.get_or_404(item_id)
    invoice = item.invoice
    
    db.session.delete(item)
    db.session.commit()
    
    # Przelicz total faktury
    invoice.calculate_totals()
    db.session.commit()

    return jsonify({"message": "Item deleted"}), 200