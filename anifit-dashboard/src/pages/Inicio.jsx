import CollarCard from "../components/CollarCard";
import SystemStatus from "../components/SystemStatus";
import ActivityFeed from "../components/ActivityFeed";

export default function Inicio() {
  const collares = [1, 2, 3];

  return (
    <>
      <h1 className="page-title">Resumen general</h1>

      <div className="dashboard-row">
        <SystemStatus />
        <ActivityFeed />
      </div>

      <h2 className="section-title">Collares conectados</h2>
      <div className="grid">
        {collares.map(i => (
          <CollarCard key={i} id={i} />
        ))}
      </div>
    </>
  );
}