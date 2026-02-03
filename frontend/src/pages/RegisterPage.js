import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api"; // Twój plik z konfiguracją axios

export default function RegisterPage() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (password !== confirmPassword) {
      setError("Hasła muszą się zgadzać!");
      return;
    }

    try {
      const res = await api.post("/users/register", {
        username,
        email,
        password,
      });

      setSuccess("Rejestracja zakończona pomyślnie!");
      console.log(res.data);

      // Po rejestracji przekierowanie do logowania po krótkim czasie
      setTimeout(() => navigate("/"), 1500);
    } catch (err) {
      console.error(err);
      const msg = err.response?.data?.error || err.message || "Błąd rejestracji";
      setError(msg);
    }
  };

  return (
    <div style={{ maxWidth: 420, margin: "40px auto", padding: 16 }}>
      <h2>Rejestracja</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 8 }}>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Nazwa użytkownika"
            style={{ width: "100%", padding: 8 }}
            required
          />
        </div>

        <div style={{ marginBottom: 8 }}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            style={{ width: "100%", padding: 8 }}
            required
          />
        </div>

        <div style={{ marginBottom: 8 }}>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Hasło"
            style={{ width: "100%", padding: 8 }}
            required
          />
        </div>

        <div style={{ marginBottom: 8 }}>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Potwierdź hasło"
            style={{ width: "100%", padding: 8 }}
            required
          />
        </div>

        <button type="submit" style={{ padding: "8px 16px" }}>
          Zarejestruj
        </button>
      </form>

      {error && <p style={{ color: "red", marginTop: 12 }}>{error}</p>}
      {success && <p style={{ color: "green", marginTop: 12 }}>{success}</p>}

      <p style={{ marginTop: 15 }}>
        Masz już konto?{" "}
        <span
          style={{ color: "blue", cursor: "pointer" }}
          onClick={() => navigate("/")}
        >
          Zaloguj się
        </span>
      </p>
    </div>
  );
}
