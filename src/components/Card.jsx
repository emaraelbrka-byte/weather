export default function Card({ head, foot }) {
  return (
    <div className="Card">
      <span className="card-head">{head}</span>
      <span className="card-value">{foot}</span>
    </div>
  );
}
