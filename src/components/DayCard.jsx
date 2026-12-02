export default function DayCard({ day, icon, max, min }) {
  return (
    <div className="day-card">
      <span>{day}</span>
      <span>{icon}</span>
      <div className="temps">
        <span className="max">{max}</span>
        <span className="min">{min}</span>
      </div>
    </div>
  );
}
