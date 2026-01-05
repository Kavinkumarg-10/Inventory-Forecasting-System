export default function Dashboard() {
  return (
    <main className="content">
      <h1>Dashboard Overview</h1>

      <div className="cards">
        <Card title="Total Products" value="5" color="blue" />
        <Card title="Low Stock Alerts" value="0" color="orange" />
        <Card title="Sales (7 Days)" value="0" color="green" />
        <Card title="Pending Orders" value="0" color="purple" />
      </div>
    </main>
  );
}

function Card({ title, value, color }) {
  return (
    <div className={`card ${color}`}>
      <div className="card-icon"></div>
      <p>{title}</p>
      <h2>{value}</h2>
    </div>
  );
}
