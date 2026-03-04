export default function Header() {
  function logout() {
    localStorage.removeItem("logged");
    window.location.href = "/login";
  }

  return (
    <header className="header">
      <h2>Panel de Control</h2>
      <button className="btn" onClick={logout}>Cerrar sesión</button>
    </header>
  );
}