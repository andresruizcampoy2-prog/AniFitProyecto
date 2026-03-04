export default function Ubicacion() {
  return (
    <>
      <h1 className="page-title">Ubicación del collar</h1>

      <div className="dashboard-row">
        <div className="card card-large">
          <h2>Mapa en tiempo (simulado)</h2>
          <div className="map-wrapper">
            <iframe
              title="Mapa collar"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d9979.999999!2d-3.7037902!3d40.4167754!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd4229972e0e3b%3A0x123456789abcdef!2sMadrid!5e0!3m2!1ses!2ses!4v1700000000000"
              width="100%"
              height="300"
              style={{ border: 0, borderRadius: "12px" }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

        <div className="card card-medium">
          <h2>Última posición</h2>
          <p><strong>Collar:</strong> #2</p>
          <p><strong>Coordenadas:</strong> 40.4168, -3.7038</p>
          <p><strong>Zona:</strong> Parque cercano</p>
          <p><strong>Actualizado:</strong> hace 3 min</p>
        </div>

        <div className="card card-medium">
          <h2>Resumen de movimiento</h2>
          <p><strong>Distancia hoy:</strong> 3.4 km</p>
          <p><strong>Tiempo activo:</strong> 1 h 12 min</p>
          <p><strong>Zona segura:</strong> Activada</p>
        </div>
      </div>
    </>
  );
}