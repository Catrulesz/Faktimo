import React from "react";
import { useNavigate } from "react-router-dom";


function DashboardPage() {
  const navigate = useNavigate();

  return (
    <div>
     
      <h1 style={{ textAlign: "center", marginTop: "40px" }}>Panel główny</h1>
      <p style={{ textAlign: "center" }}>
        Wybierz moduł, który chcesz otworzyć:
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          marginTop: "30px",
        }}
      >
        <button onClick={() => navigate("/documents")}>Dokumenty</button>
        <button onClick={() => navigate("/invoicing")}>Fakturowanie</button>
        <button onClick={() => navigate("/reports")}>Raporty</button>
      </div>
    </div>
  );
}

export default DashboardPage;
