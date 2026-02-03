from app import db

from .user import User
from .client import Client
from .document import Document
from .invoice import Invoice
from .report import Report

__all__ = [
    "db",
    "User",
    "Client",
    "Document",
    "Invoice",
    "Report"
]
