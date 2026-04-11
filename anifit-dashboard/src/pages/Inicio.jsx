import SystemStatus from "../components/SystemStatus";
import ActivityFeed from "../components/ActivityFeed";

export default function Inicio() {
  return (
    <>
      <h1 className="page-title">Resumen general</h1>

      <div className="dashboard-row">
        <SystemStatus />
        <ActivityFeed />
      </div>

      <div className="info-card">
        <h2>Bienvenido a AniFit</h2>
        <p>
          Aquí puedes acceder a tu información personal y de configuración.
        </p>
        <p>
          Usa la sección de <strong>Configuración</strong> para modificar tu cuenta y seguridad.
        </p>
      </div>
    </>
  );
}