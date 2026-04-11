import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h1 className="title">AniFit</h1>

      <NavLink to="/" className="nav-item">Inicio</NavLink>
      <NavLink to="/ubicacion" className="nav-item">Ubicación</NavLink>
      <NavLink to="/temperatura" className="nav-item">Temperatura</NavLink>
      <NavLink to="/pulso" className="nav-item">Pulso</NavLink>
      <NavLink to="/configuracion" className="nav-item">Configuración</NavLink>
    </aside>
  );
}