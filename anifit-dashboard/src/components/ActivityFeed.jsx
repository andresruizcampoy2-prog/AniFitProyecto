const events = [
  "Collar 2 salió de la zona segura hace 5 min",
  "Collar 1 detectó pulso elevado hace 12 min",
  "Collar 3 se reconectó hace 20 min",
  "Nueva actualización de firmware disponible",
];

export default function ActivityFeed() {
  return (
    <div className="card card-large">
      <h2>Actividad reciente</h2>
      <ul className="activity-list">
        {events.map((e, i) => (
          <li key={i}>{e}</li>
        ))}
      </ul>
    </div>
  );
}