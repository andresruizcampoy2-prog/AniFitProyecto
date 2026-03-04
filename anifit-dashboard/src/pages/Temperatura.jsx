import TemperatureChart from "../components/TemperatureChart";

export default function Temperatura() {
  return (
    <>
      <h1 className="page-title">Monitor de temperatura</h1>

      <div className="dashboard-row">
        <div className="card card-large">
          <h2>Evolución reciente</h2>
          <TemperatureChart />
        </div>

        <div className="card card-medium">
          <h2>Estado térmico</h2>
          <p><strong>Temperatura actual:</strong> 37.2 °C</p>
          <p><strong>Rango normal:</strong> 36.5 – 38.0 °C</p>
          <p><strong>Estado:</strong> Normal</p>
        </div>

        <div className="card card-medium">
          <h2>Historial rápido</h2>
          <p>36.9 °C · hace 5 min</p>
          <p>37.1 °C · hace 10 min</p>
          <p>37.0 °C · hace 15 min</p>
          <p>36.8 °C · hace 20 min</p>
        </div>
      </div>
    </>
  );
}