export default function SystemStatus() {
  return (
    <div className="card card-large">
      <h2>Estado del sistema</h2>
      <p><strong>Última sincronización:</strong> hace 2 min</p>
      <p><strong>Servidor:</strong> Operativo</p>
      <p><strong>Batería media:</strong> 78%</p>
      <p><strong>Conexión segura:</strong> Activa</p>
    </div>
  );
}