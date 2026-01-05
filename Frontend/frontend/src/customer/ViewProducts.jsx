import { useEffect, useState } from "react";
import API from "../services/api";
import BuyProductModal from "./BuyProductModal";

export default function ViewProducts() {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [purchaseDate, setPurchaseDate] = useState(
  new Date().toISOString().split("T")[0]
);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    const res = await API.get("/products");
    setProducts(res.data);
  };

  return (
    <>
      <div className="inventory-header">
        <h1>Available Products</h1>

        <div className="date-picker">
          <input
            type="date"
            value={purchaseDate}
            max={new Date().toISOString().split("T")[0]}
            onChange={(e) => setPurchaseDate(e.target.value)}
          />
        </div>
      </div>


      <table className="inventory-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Available</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>{p.category}</td>
              <td>₹ {p.unitPrice}</td>
              <td>{p.onHand}</td>
              <td>
                <button
                  className="primary-btn"
                  disabled={p.onHand <= 0}
                  onClick={() => setSelectedProduct(p)}
                >
                  Buy
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {selectedProduct && (
        <BuyProductModal
            product={selectedProduct}
            purchaseDate={purchaseDate}
            close={() => setSelectedProduct(null)}
            refresh={loadProducts}   // ✅ ADD THIS
        />
        )}
    </>
  );
}
