import React from "react";
import { useApp } from "../context/AppContext";

export default function Sidebar({ currentPage, onNavigate, isAdmin }) {
  const { currentUser, adminUsers } = useApp();
  const onlineCount = adminUsers.filter(u => u.online).length;

  const userLinks = [
    { id: "dashboard",    label: "Dashboard",         icon: "⊞" },
    { id: "search",       label: "Search City Details",icon: "🔍" },
    { id: "report",       label: "Report Issue",       icon: "⚠" },
    { id: "amenities",    label: "View Amenities",     icon: "📍" },
    { id: "transport",    label: "Transport Services", icon: "🚌" },
    { id: "emergency",    label: "Emergency Services", icon: "🚨" },
    { id: "environment",  label: "Environment",        icon: "🌿" },
    { id: "utilities",    label: "Utilities",          icon: "💡" },
  ];
  const adminLinks = [
    { id: "dashboard",      label: "Dashboard",              icon: "⊞" },
    { id: "users",          label: "User Management",        icon: "👥", badge: onlineCount > 0 ? `${onlineCount} online` : null },
    { id: "manage",         label: "Manage City Info",       icon: "📄" },
    { id: "services",       label: "Public Services",        icon: "🏛" },
    { id: "infrastructure", label: "Infrastructure",         icon: "🔧" },
    { id: "issues",         label: "Issue Tracker",          icon: "⚠" },
    { id: "analytics",      label: "Analytics",              icon: "📊" },
  ];
  const links = isAdmin ? adminLinks : userLinks;

  return (
    <div style={{ width: "252px", minHeight: "100vh", background: "white", borderRight: "1px solid #e5e7eb", display: "flex", flexDirection: "column", fontFamily: "'Segoe UI',sans-serif" }}>
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "18px 16px", background: "linear-gradient(135deg,#7c3aed,#4f46e5)", color: "white" }}>
        <div style={{ background: "rgba(255,255,255,0.2)", borderRadius: "8px", padding: "6px", display: "flex" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="2"/>
            <path d="M9 9h2M13 9h2M9 13h2M13 13h2"/>
          </svg>
        </div>
        <div>
          <div style={{ fontSize: "12px", fontWeight: "700" }}>Smart City App</div>
          <div style={{ fontSize: "10px", opacity: 0.8 }}>Managing cities for a better tomorrow</div>
        </div>
      </div>

      {/* User info strip */}
      <div style={{ padding: "12px 14px", borderBottom: "1px solid #f3f4f6", background: "#fafafa", display: "flex", alignItems: "center", gap: "10px" }}>
        <div style={{ width: "34px", height: "34px", borderRadius: "50%", background: "linear-gradient(135deg,#7c3aed,#4f46e5)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: "700", fontSize: "13px", flexShrink: 0 }}>
          {currentUser?.name?.charAt(0).toUpperCase()}
        </div>
        <div>
          <div style={{ fontSize: "13px", fontWeight: "700", color: "#111827" }}>{currentUser?.name}</div>
          <div style={{ fontSize: "11px", color: "#6b7280" }}>{isAdmin ? "🛡 Administrator" : "👤 Citizen"}</div>
        </div>
      </div>

      {/* Nav links */}
      <nav style={{ display: "flex", flexDirection: "column", padding: "12px 8px", flex: 1 }}>
        {links.map(link => (
          <button key={link.id}
            style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px 12px", borderRadius: "8px", border: "none", cursor: "pointer", textAlign: "left", fontSize: "13px", fontWeight: "500", marginBottom: "2px", background: currentPage === link.id ? "linear-gradient(135deg,#7c3aed,#4f46e5)" : "transparent", color: currentPage === link.id ? "white" : "#374151", position: "relative" }}
            onClick={() => onNavigate(link.id)}>
            <span style={{ fontSize: "16px", width: "20px", textAlign: "center", flexShrink: 0 }}>{link.icon}</span>
            <span style={{ flex: 1 }}>{link.label}</span>
            {link.badge && (
              <span style={{ background: "#7c3aed", color: "white", borderRadius: "10px", padding: "1px 7px", fontSize: "10px", fontWeight: "700" }}>{link.badge}</span>
            )}
          </button>
        ))}
      </nav>

      {/* Bottom info */}
      <div style={{ padding: "12px 14px", borderTop: "1px solid #f3f4f6", background: "#fafafa" }}>
        <div style={{ fontSize: "11px", color: "#9ca3af", textAlign: "center" }}>Smart City Application v1.0</div>
      </div>
    </div>
  );
}
