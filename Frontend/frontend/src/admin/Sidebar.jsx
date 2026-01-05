import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <NavLink to="/admin/dashboard" className="menu-item">
        Dashboard
      </NavLink>

      <NavLink to="/admin/inventory" className="menu-item">
        Inventory
      </NavLink>

      <NavLink to="/admin/forecasting" className="menu-item">
        Forecasting
      </NavLink>

      <NavLink to="/admin/purchase-orders" className="menu-item">
        Purchase Orders
      </NavLink>
    </aside>
  );
}
