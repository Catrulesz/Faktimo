import React from "react";
import "./Navbar.css";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
    const { user, logout, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    if (!user?.token) return null; // navbar tylko dla zalogowanych


    return (
        <nav style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "10px 20px",
            backgroundColor: "#282c34",
            color: "white"
        }}>
            <div style={{ display: "flex", gap: "15px" }}>
                <Link to="/dashboard" style={{ color: "white", textDecoration: "none" }}>Dashboard</Link>
<<<<<<< HEAD
=======
                <Link to="/users" style={{ color: "white", textDecoration: "none" }}>Użytkownicy</Link>
>>>>>>> 772be3c2be16fe4760680f9c4a6f87c6331609cc
                <Link to="/clients" style={{ color: "white", textDecoration: "none" }}>Klienci</Link>
                <Link to="/documents" style={{ color: "white", textDecoration: "none" }}>Dokumenty</Link>
                <Link to="/invoicing" style={{ color: "white", textDecoration: "none" }}>Faktury</Link>
                <Link to="/reports" style={{ color: "white", textDecoration: "none" }}>Raporty</Link>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
                <span>Witaj, {user.username || "User"}</span>
                <button
                    onClick={logout}
                    style={{
                        backgroundColor: "red",
                        color: "white",
                        border: "none",
                        padding: "6px 12px",
                        cursor: "pointer"
                    }}
                >
                    Wyloguj
                </button>
            </div>
        </nav>
    );
}
