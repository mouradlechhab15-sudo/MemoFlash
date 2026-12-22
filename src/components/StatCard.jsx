export default function StatCard({ label, value, detail }) {
  return (
    <div className="stat-card">
      <p className="stat-label">{label}</p>
      <h2>{value}</h2>
      {detail && <p className="muted">{detail}</p>}
    </div>
  )
}
