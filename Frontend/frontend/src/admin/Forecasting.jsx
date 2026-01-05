import { useEffect, useState } from "react";
import API from "../services/api";

export default function Forecasting() {
  const [data, setData] = useState([]);

  useEffect(() => {
    loadForecast();
  }, []);

  const loadForecast = async () => {
    const res = await API.get("/admin/forecast");
    setData(res.data);
  };

  // 🟡 EMPTY STATE
  if (data.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-card">
          <div className="empty-icon">📦</div>
          <h2>No Products Available</h2>
          <p>Add products to inventory to see forecasting data.</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <h1>Demand Forecast (Last 7 Days)</h1>

      <table className="inventory-table">
        <thead>
          <tr>
            <th>Product</th>
            <th>Stock</th>
            <th>Avg Daily Demand</th>
            <th>Days Left</th>
            <th>Status</th>
            <th>Suggested Reorder</th>
          </tr>
        </thead>

        <tbody>
          {data.map((f, i) => (
            <tr key={i}>
              <td>{f.productName}</td>
              <td>{f.onHand}</td>
              <td>{f.avgDailyDemand.toFixed(2)}</td>
              <td>
                {typeof f.daysToStockOut === "number"
                  ? f.daysToStockOut.toFixed(2)
                  : "-"}
              </td>
              <td>
                <span className={`status ${f.status.toLowerCase()}`}>
                  {f.status}
                </span>
              </td>
              <td>{f.suggestedReorderQty}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
