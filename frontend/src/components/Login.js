import React, { useState } from "react";
import { loginUser } from "../api";

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await loginUser({ email, password });
    if (response.access_token) {
      localStorage.setItem("token", response.access_token);
      onLogin();
    } else {
      setError(response.msg || "Błąd logowania");
    }
  };

  return (
    <div className="form-container">
      <h2>Logowanie</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Hasło"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Zaloguj</button>
      </form>
      {error && <p className="error">{error}</p>}
    </div>
  );
}

export default Login;
