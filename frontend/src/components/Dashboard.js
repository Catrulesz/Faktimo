import React from "react";

function Dashboard({ onLogout }) {
  const email = localStorage.getItem("userEmail");

  return (
    <div className="dashboard">
      <h2>Witaj {email || "użytkowniku"}!</h2>
      <button onClick={onLogout}>Wyloguj</button>
    </div>
  );
}

export default Dashboard;
