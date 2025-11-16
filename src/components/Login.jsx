// src/components/Login.jsx
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    // Acceptăm orice valori introduse
    login(identifier, password);
  }

  return (
    <div className="login-container">
      <h2>Autentificare</h2>
      <p style={{ fontSize: "0.9rem", color: "#555" }}>
        (Pentru demo: orice email și parolă sunt acceptate.)
      </p>
      <form onSubmit={handleSubmit} className="login-form">
        <label>
          Email / username
          <input
            type="text"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            required
          />
        </label>

        <label>
          Parolă
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>

        <button type="submit">Login</button>
      </form>
    </div>
  );
}
