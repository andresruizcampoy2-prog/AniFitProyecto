import { useEffect, useState } from "react";

const API_BASE = "http://localhost:8000"; // backend PHP

export default function RealtimeSensores() {
  const [datos, setDatos] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelado = false;

    const pedir = async () => {
      try {
        const res = await fetch(`${API_BASE}/api/sensores/ultimo.php`, {
          method: "GET",
          headers: { "Accept": "application/json" }
        });

        const json = await res.json();
        if (!cancelado) {
          setDatos(json.datos ?? null);
          setError("");
        }
      } catch (e) {
        if (!cancelado) setError("No se pudo conectar con el backend.");
      }
    };

    // primera carga
    pedir();

    // “tiempo real” por polling cada 1 segundo
    const id = setInterval(pedir, 1000);

    return () => {
      cancelado = true;
      clearInterval(id);
    };
  }, []);

  return (
    <div style={{ padding: 16 }}>
      <h2>Datos en tiempo real (AniFit)</h2>

      {error && <p style={{ color: "crimson" }}>{error}</p>}

      {!datos ? (
        <p>Aún no hay datos… (envía un POST al receptor)</p>
      ) : (
        <div style={{ lineHeight: 1.8 }}>
          <div><b>Collar:</b> {datos.collar_id}</div>
          <div><b>Temperatura:</b> {datos.temperatura}</div>
          <div><b>Pulso:</b> {datos.pulso}</div>
          <div><b>Lat:</b> {datos.lat}</div>
          <div><b>Lon:</b> {datos.lon}</div>
          <div><b>Timestamp:</b> {datos._ts}</div>
        </div>
      )}
    </div>
  );
}