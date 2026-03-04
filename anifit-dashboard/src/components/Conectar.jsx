import { useState } from "react";

export default function Conectar() {
  const [status, setStatus] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();
    setStatus("connecting");

    setTimeout(() => {
      setStatus("success");
    }, 1200);
  }

  return (
    <>
      <h1 className="page-title">Conectar collar</h1>

      <div className="dashboard-row">
        <div className="card card-large">
          <h2>Datos de conexión</h2>
          <form className="connect-form" onSubmit={handleSubmit}>
            <label>
              ID del collar
              <input type="text" placeholder="Ej: ANF-002" required />
            </label>

            <label>
              Código de emparejamiento
              <input type="password" placeholder="••••••" required />
            </label>

            <label>
              Nombre del animal
              <input type="text" placeholder="Ej: Rocky" />
            </label>

            <label>
              Modo de uso
              <select>
                <option>Normal</option>
                <option>Deportivo</option>
                <option>Sueño</option>
              </select>
            </label>

            <button type="submit" className="btn">
              {status === "connecting" ? "Conectando..." : "Conectar collar"}
            </button>

            {status === "success" && (
              <p className="connect-success">
                Collar conectado correctamente.
              </p>
            )}
          </form>
        </div>

        <div className="card card-medium">
          <h2>Consejos de conexión</h2>
          <p>- Asegúrate de que el collar está encendido.</p>
          <p>- Mantén el collar cerca del dispositivo.</p>
          <p>- Comprueba que el Bluetooth está activado.</p>
          <p>- Si falla, reinicia el collar y vuelve a intentar.</p>
        </div>
      </div>
    </>
  );
}