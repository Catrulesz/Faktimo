import React from "react";
import { useNavigate } from "react-router-dom";

function DashboardPage() {
  const navigate = useNavigate();

  const modules = [
    {
      title: "Dokumenty",
      description: "Zarządzaj dokumentami, przeglądaj i filtruj według kategorii",
      path: "/documents",
      color: "#2196F3",
    },
    {
      title: "Klienci",
      description: "Dodawaj, edytuj i zarządzaj bazą klientów",
      path: "/clients",
      color: "#9C27B0",
    },
    {
      title: "Fakturowanie",
      description: "Twórz faktury, generuj PDF, zarządzaj pozycjami",
      path: "/invoicing",
      color: "#FF9800",
    },
    {
      title: "Raporty",
      description: "Generuj raporty finansowe za wybrane okresy",
      path: "/reports",
      color: "#4CAF50",
    }
  ];

  return (
    <div style={{ padding: 20, maxWidth: 1200, margin: "0 auto" }}>
      {/* LOGO */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginTop: 40,
          marginBottom: 50,
        }}
      >
        <img
          src="/logo.png"
          alt="DocFlowSystem logo"
          style={{
            height: 150,
            background: "white",
            padding: "20px 30px",
            borderRadius: 12,
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          }}
        />
      </div>

      {/* NAGŁÓWEK */}
      <h1 
        style={{ 
          textAlign: "center", 
          marginBottom: 15,
          fontSize: 36,
          color: "#333"
        }}
      >
        Panel główny
      </h1>

      <p 
        style={{ 
          textAlign: "center",
          color: "#666",
          fontSize: 18,
          marginBottom: 60
        }}
      >
        Wybierz moduł, który chcesz otworzyć:
      </p>

      {/* KAFELKI MODUŁÓW */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 30,
          marginTop: 30,
        }}
      >
        {modules.map((module) => (
          <div
            key={module.path}
            onClick={() => navigate(module.path)}
            style={{
              border: "1px solid #ddd",
              borderRadius: 12,
              padding: 30,
              cursor: "pointer",
              transition: "all 0.3s ease",
              backgroundColor: "white",
              boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
              position: "relative",
              overflow: "hidden",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.15)";
              e.currentTarget.style.borderColor = module.color;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.08)";
              e.currentTarget.style.borderColor = "#ddd";
            }}
          >
            {/* Pasek kolorowy na górze */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: 4,
                backgroundColor: module.color,
              }}
            />

            {/* Tytuł */}
            <h3
              style={{
                margin: "20px 0 15px 0",
                fontSize: 24,
                color: "#333",
                textAlign: "center",
              }}
            >
              {module.title}
            </h3>

            {/* Opis */}
            <p
              style={{
                margin: 0,
                fontSize: 15,
                color: "#666",
                textAlign: "center",
                lineHeight: 1.6,
                minHeight: 48,
              }}
            >
              {module.description}
            </p>

            {/* Przycisk */}
            <div
              style={{
                marginTop: 25,
                textAlign: "center",
              }}
            >
              <span
                style={{
                  display: "inline-block",
                  padding: "12px 24px",
                  backgroundColor: module.color,
                  color: "white",
                  borderRadius: 5,
                  fontSize: 15,
                  fontWeight: "bold",
                }}
              >
                Otwórz moduł
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DashboardPage;
