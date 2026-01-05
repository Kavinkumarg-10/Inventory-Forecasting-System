import { useEffect, useState } from "react";
import API from "../services/api";

export default function PurchaseOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    const res = await API.get("/admin/purchase-orders");
    setOrders(res.data);
  };

  const generateOrders = async () => {
    await API.post("/admin/purchase-orders/generate");
    loadOrders();
  };

  // 🟡 EMPTY STATE
  if (orders.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-card">
          <div className="empty-icon">📦</div>
          <h2>No Purchase Orders Found</h2>
          <p>
            No products are currently in CRITICAL stock level.
          </p>
          <button className="primary-btn" onClick={generateOrders}>
            Generate Purchase Orders
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="inventory-header">
        <h1>Purchase Orders</h1>
        <button className="primary-btn" onClick={generateOrders}>
          Generate Orders
        </button>
      </div>

      <table className="inventory-table">
        <thead>
          <tr>
            <th>Product</th>
            <th>Current Stock</th>
            <th>Reorder Qty</th>
            <th>Status</th>
            <th>Created Date</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((o) => (
            <tr key={o.id}>
              <td>{o.productName}</td>
              <td>{o.currentStock}</td>
              <td>{o.reorderQuantity}</td>
              <td>
                <span className="status critical">
                  {o.status}
                </span>
              </td>
              <td>{o.createdDate}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
