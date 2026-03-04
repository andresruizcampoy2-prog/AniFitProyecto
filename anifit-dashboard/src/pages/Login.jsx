import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    if (user === "admin" && pass === "1234") {
      localStorage.setItem("logged", "true");
      navigate("/");
    } else {
      setError("Credenciales incorrectas");
    }
  }

  return (
    <div className="login-container">
      <form className="login-box" onSubmit={handleSubmit}>
        <h2>Acceso al Panel</h2>

        <label>
          Usuario
          <input
            type="text"
            value={user}
            onChange={(e) => setUser(e.target.value)}
            placeholder="Introduce tu usuario"
            required
          />
        </label>

        <label>
          Contraseña
          <input
          
            type="password"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
            placeholder="••••••••"
            required
          />
        </label>

        {error && <p className="login-error">{error}</p>}

        <button className="btn" type="submit">
          Entrar
        </button>

        <p className="login-footer">Collar AniFit · 2026</p>
      </form>
    </div>
  );
}