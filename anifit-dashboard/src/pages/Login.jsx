import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");
  const [isRegister, setIsRegister] = useState(false); // Estado para alternar entre login y registro
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const endpoint = isRegister
      ? "http://anifit.local/api/auth/register.php"
      : "http://anifit.local/api/auth/login.php";

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ username: user, password: pass }),
      });

      const data = await response.json();
      console.log("Login response:", data); // Debug

      if (data.status === "success") {
        if (isRegister) {
          setError("Usuario registrado. Ahora inicia sesión.");
          setIsRegister(false); // Cambiar a login después de registro
        } else {
          // Guardar datos del usuario en localStorage
          console.log("User data to save:", data.data); // Debug
          localStorage.setItem("user", JSON.stringify(data.data));
          console.log("Saved to localStorage:", localStorage.getItem("user")); // Debug
          navigate("/");
        }
      } else {
        setError(data.message);
      }
    } catch (err) {
      console.error("Login error:", err); // Debug
      setError("Error de conexión con el servidor");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-container">
      <form className="login-box" onSubmit={handleSubmit}>
        <h2>{isRegister ? "Registro" : "Acceso al Panel"}</h2>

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

        <button type="submit" className="btn" disabled={loading}>
          {loading ? "Cargando..." : (isRegister ? "Registrarse" : "Iniciar Sesión")}
        </button>

        <p className="login-toggle">
          {isRegister ? "¿Ya tienes cuenta?" : "¿No tienes cuenta?"}{" "}
          <button type="button" className="btn-link" onClick={() => setIsRegister(!isRegister)}>
            {isRegister ? "Inicia Sesión" : "Regístrate"}
          </button>
        </p>

        <p className="login-footer">Collar AniFit · 2026</p>
      </form>
    </div>
  );
}