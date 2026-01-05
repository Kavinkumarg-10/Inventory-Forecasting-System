import { useState } from "react";
import API from "../services/api";

export default function AddProductModal({ close, refresh ,product}) {
  const [form, setForm] = useState({
  name: product?.name || "",
  category: product?.category || "",
  unitPrice: product?.unitPrice || "",
  onHand: product?.onHand || "",
  reorderPoint: product?.reorderPoint || "",
  reorderQuantity: product?.reorderQuantity || "",
});


  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async () => {
    await API.post("/products", {
      name: form.name,
      category: form.category,
      unitPrice: Number(form.unitPrice),
      onHand: Number(form.onHand),
      reorderPoint: Number(form.reorderPoint),
      reorderQuantity: Number(form.reorderQuantity),
    });

    refresh();
    close();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <div className="modal-header">
          <h2>Add New Product</h2>
          <span className="close-btn" onClick={close}>✕</span>
        </div>

        <div className="modal-body">
          <input name="name" placeholder="Product Name *" onChange={handleChange} />
          <input name="category" placeholder="Category *" onChange={handleChange} />
          <input name="unitPrice" type="number" placeholder="Unit Price *" onChange={handleChange} />

          {/* ✅ FIXED */}
          <input
            name="onHand"
            type="number"
            placeholder="Available Quantity *"
            onChange={handleChange}
          />

          <input name="reorderPoint" type="number" placeholder="Reorder Point *" onChange={handleChange} />
          <input name="reorderQuantity" type="number" placeholder="Reorder Quantity *" onChange={handleChange} />
        </div>

        <div className="modal-footer">
          <button className="cancel-btn" onClick={close}>Cancel</button>
          <button className="primary-btn" onClick={handleSubmit}>
          {product ? "Update" : "Create"}
          </button>
        </div>
      </div>
    </div>
  );
}
