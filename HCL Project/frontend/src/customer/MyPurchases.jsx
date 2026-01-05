import { useEffect, useState } from "react";
import API from "../services/api";

export default function MyPurchases() {
  const [purchases, setPurchases] = useState([]);

  useEffect(() => {
    loadPurchases();
  }, []);

  const loadPurchases = async () => {
    try {
      const res = await API.get("/purchases");
      setPurchases(res.data);
    } catch (err) {
      // Backend not ready → show empty state
      setPurchases([]);
    }
  };

  // 🔹 EMPTY STATE UI
  if (purchases.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-card">
          <div className="empty-icon">🛒</div>
          <h2>No purchases found</h2>
          <p>
            You haven’t purchased any products yet.
            <br />
            Once you buy a product, it will appear here.
          </p>
        </div>
      </div>
    );
  }

  // 🔹 PURCHASE TABLE
  return (
    <>
      <h1>My Purchases</h1>

      <table className="inventory-table">
        <thead>
          <tr>
            <th>Product</th>
            <th>Category</th>
            <th>Quantity</th>
            <th>Total Price</th>
            <th>Purchased_Date</th>
          </tr>
        </thead>

        <tbody>
          {purchases.map((p) => (
            <tr key={p.id}>
              <td>{p.productName}</td>
              <td>{p.category}</td>
              <td>{p.quantity}</td>
              <td>₹ {p.totalPrice}</td>
              <td>{p.purchaseDate}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
