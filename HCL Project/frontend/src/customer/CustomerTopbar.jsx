import { useNavigate } from "react-router-dom";

export default function CustomerTopbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/";
    navigate("/"); 
  };

  return (
    <header className="topbar">
      <div className="topbar-content" style={{ display: "flex", justifyContent: "space-between" }}>
        <div className="logo">
          <div className="logo-box">📦</div>
          <span>Inventory Forecasting System</span>
        </div>

        <button className="primary-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </header>
  );
}
