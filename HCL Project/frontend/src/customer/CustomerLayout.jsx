import { Outlet } from "react-router-dom";
import CustomerSidebar from "./CustomerSidebar";
import CustomerTopbar from "./CustomerTopbar";
import "../styles/dashboard.css";

export default function CustomerLayout() {
  return (
    <div className="app-container">
      <CustomerTopbar />

      <div className="body-container">
        <CustomerSidebar />

        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
