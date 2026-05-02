import React from "react";
import { useApp } from "../context/AppContext";
import NotificationPanel from "./NotificationPanel";

export default function Navbar() {
  const { currentUser, logout } = useApp();
  const isAdmin = currentUser?.role === "ADMIN" || currentUser?.role === "admin";
  return (
    <div style={{ height: "56px", background: "linear-gradient(135deg,#7c3aed,#4f46e5)", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 24px", color: "white", fontFamily: "'Segoe UI',sans-serif" }}>
      <div style={{ fontSize: "14px", opacity: 0.85, fontWeight: "500" }}>
        {isAdmin ? "🛡 Admin Panel" : "🏙️ Smart City Portal"}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <NotificationPanel />
        <div style={{ width: "1px", height: "28px", background: "rgba(255,255,255,0.3)" }} />
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ width: "32px", height: "32px", borderRadius: "50%", background: "rgba(255,255,255,0.25)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontSize: "14px" }}>
            {currentUser?.name?.charAt(0).toUpperCase()}
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: "13px", fontWeight: "700" }}>{currentUser?.name}</div>
            <div style={{ fontSize: "11px", opacity: 0.8 }}>{isAdmin ? "Administrator" : "Citizen User"}</div>
          </div>
        </div>
        <button onClick={logout} style={{ background: "rgba(255,255,255,0.2)", border: "1px solid rgba(255,255,255,0.3)", color: "white", padding: "7px 16px", borderRadius: "7px", cursor: "pointer", fontSize: "13px", fontWeight: "600" }}>
          → Logout
        </button>
      </div>
    </div>
  );
}
