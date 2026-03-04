import { useState } from "react";

export default function CollarCard({ id }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="card">
      <h2>Collar {id}</h2>
      <p>Estado: Conectado</p>
      <p>Última sync: {id * 5} min</p>

      <button onClick={() => setOpen(!open)} className="btn">
        {open ? "Mostrar menos" : "Mostrar más"}
      </button>

      <div className={`extra ${open ? "open" : ""}`}>
        <p>GPS: 40.41{id} / 3.70{id}</p>
        <p>Temp: 36.{id}°C</p>
        <p>Pulso: 7{id} BPM</p>
        <p>Bluetooth activo</p>
      </div>
    </div>
  );
}