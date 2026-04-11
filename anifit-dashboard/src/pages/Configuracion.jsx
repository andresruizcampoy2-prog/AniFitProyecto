import { useState, useEffect } from "react";

export default function Configuracion() {
  const [user, setUser] = useState(null);
  const [passwordActual, setPasswordActual] = useState("");
  const [passwordNueva, setPasswordNueva] = useState("");
  const [passwordConfirmar, setPasswordConfirmar] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("perfil");

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("user") || "{}");
    if (userData.id) {
      setUser(userData);
      setLoading(false);
    } else {
      setError("No estás autenticado");
      setLoading(false);
    }
  }, []);

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!passwordActual || !passwordNueva || !passwordConfirmar) {
      setError("Completa todos los campos");
      return;
    }

    if (passwordNueva !== passwordConfirmar) {
      setError("Las nuevas contraseñas no coinciden");
      return;
    }

    if (passwordNueva.length < 8) {
      setError("La contraseña debe tener al menos 8 caracteres");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("http://anifit.local/api/usuarios/perfil.php", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          id: user.id,
          password_actual: passwordActual,
          password_nueva: passwordNueva,
          password_confirmar: passwordConfirmar,
        }),
      });

      const data = await response.json();

      if (data.status === "success") {
        setMessage("Contraseña actualizada correctamente");
        setPasswordActual("");
        setPasswordNueva("");
        setPasswordConfirmar("");
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError("Error al actualizar contraseña");
    } finally {
      setLoading(false);
    }
  };

  const downloadReport = () => {
    setMessage("Descarga de reporte en desarrollo...");
    // Aquí iría la lógica para descargar un reporte
  };

  if (loading) {
    return <p className="loading-text">Cargando configuración...</p>;
  }

  return (
    <>
      <h1 className="page-title">Configuración</h1>

      <div className="config-container">
        <div className="config-tabs">
          <button
            className={`tab-button ${activeTab === "perfil" ? "active" : ""}`}
            onClick={() => setActiveTab("perfil")}
          >
            Mi Perfil
          </button>
          <button
            className={`tab-button ${activeTab === "seguridad" ? "active" : ""}`}
            onClick={() => setActiveTab("seguridad")}
          >
            Seguridad
          </button>
          <button
            className={`tab-button ${activeTab === "reportes" ? "active" : ""}`}
            onClick={() => setActiveTab("reportes")}
          >
            Reportes
          </button>
        </div>

        {/* TAB: PERFIL */}
        {activeTab === "perfil" && (
          <div className="config-content">
            <div className="config-card">
              <h2>Información de Cuenta</h2>
              <div className="info-row">
                <label>Usuario:</label>
                <span className="info-value">{user?.username}</span>
              </div>
              <div className="info-row">
                <label>Rol:</label>
                <span className="info-value">
                  {user?.rol === "admin" ? "Administrador" : "Usuario"}
                </span>
              </div>
              <div className="info-row">
                <label>Miembro desde:</label>
                <span className="info-value">
                  {new Date(user?.creado_en).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* TAB: SEGURIDAD */}
        {activeTab === "seguridad" && (
          <div className="config-content">
            <div className="config-card">
              <h2>Cambiar Contraseña</h2>

              {message && <p className="success-message">{message}</p>}
              {error && <p className="error-message">{error}</p>}

              <form onSubmit={handleChangePassword} className="config-form">
                <label>
                  Contraseña Actual:
                  <input
                    type="password"
                    value={passwordActual}
                    onChange={(e) => setPasswordActual(e.target.value)}
                    placeholder="Introduce tu contraseña actual"
                    required
                  />
                </label>

                <label>
                  Nueva Contraseña:
                  <input
                    type="password"
                    value={passwordNueva}
                    onChange={(e) => setPasswordNueva(e.target.value)}
                    placeholder="Introduce la nueva contraseña"
                    required
                  />
                </label>

                <label>
                  Confirmar Contraseña:
                  <input
                    type="password"
                    value={passwordConfirmar}
                    onChange={(e) => setPasswordConfirmar(e.target.value)}
                    placeholder="Confirma la nueva contraseña"
                    required
                  />
                </label>

                <button type="submit" className="btn" disabled={loading}>
                  {loading ? "Actualizando..." : "Actualizar Contraseña"}
                </button>
              </form>

              <p className="password-hint">
                La contraseña debe tener al menos 4 letras y 4 números.
              </p>
            </div>
          </div>
        )}

        {/* TAB: REPORTES */}
        {activeTab === "reportes" && (
          <div className="config-content">
            <div className="config-card">
              <h2>Descargar Reportes</h2>
              <p>
                Descarga reportes detallados de tus collares y datos de sensores.
              </p>

              <div className="report-options">
                <button className="btn" onClick={downloadReport}>
                  Reporte de Temperatura
                </button>
                <button className="btn" onClick={downloadReport}>
                  Reporte de Pulso
                </button>
                <button className="btn" onClick={downloadReport}>
                  Reporte de Ubicación
                </button>
                <button className="btn" onClick={downloadReport}>
                  Reporte de Batería
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}