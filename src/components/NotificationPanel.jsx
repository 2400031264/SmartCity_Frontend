import React, { useState, useRef, useEffect } from "react";
import { useApp } from "../context/AppContext";

export default function NotificationPanel() {
  const { notifications, markNotificationRead, markAllNotificationsRead } = useApp();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const unread = notifications.filter(n => !n.read).length;

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const typeIcon = (type) => type === "success" ? "✅" : type === "error" ? "❌" : type === "warning" ? "⚠️" : "ℹ️";
  const typeBg  = (type) => type === "success" ? "#f0fdf4" : type === "error" ? "#fef2f2" : type === "warning" ? "#fffbeb" : "#f5f3ff";
  const typeColor = (type) => type === "success" ? "#7c3aed" : type === "error" ? "#dc2626" : type === "warning" ? "#d97706" : "#7c3aed";

  const timeAgo = (date) => {
    const diff = Math.floor((Date.now() - new Date(date)) / 1000);
    if (diff < 60) return "just now";
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return new Date(date).toLocaleDateString();
  };

  return (
    <div ref={ref} style={{ position: "relative" }}>
      <button onClick={() => setOpen(o => !o)}
        style={{ position: "relative", background: open ? "#f3f4f6" : "transparent", border: "1px solid #e5e7eb", borderRadius: "8px", width: "38px", height: "38px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px" }}>
        🔔
        {unread > 0 && (
          <span style={{ position: "absolute", top: "-5px", right: "-5px", background: "#dc2626", color: "white", borderRadius: "50%", width: "18px", height: "18px", fontSize: "10px", fontWeight: "700", display: "flex", alignItems: "center", justifyContent: "center", border: "2px solid white" }}>
            {unread > 9 ? "9+" : unread}
          </span>
        )}
      </button>

      {open && (
        <div style={{ position: "absolute", right: 0, top: "calc(100% + 8px)", width: "360px", background: "white", borderRadius: "14px", boxShadow: "0 10px 40px rgba(0,0,0,0.15)", border: "1px solid #e5e7eb", zIndex: 1000, overflow: "hidden" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 18px", borderBottom: "1px solid #f3f4f6" }}>
            <div style={{ fontWeight: "700", fontSize: "15px" }}>
              🔔 Notifications {unread > 0 && <span style={{ background: "#dc2626", color: "white", borderRadius: "12px", padding: "1px 7px", fontSize: "11px", marginLeft: "6px" }}>{unread}</span>}
            </div>
            {unread > 0 && (
              <button onClick={markAllNotificationsRead}
                style={{ background: "none", border: "none", color: "#7c3aed", cursor: "pointer", fontSize: "12px", fontWeight: "600" }}>
                Mark all read
              </button>
            )}
          </div>
          <div style={{ maxHeight: "380px", overflowY: "auto" }}>
            {notifications.length === 0 ? (
              <div style={{ padding: "40px 20px", textAlign: "center", color: "#9ca3af" }}>
                <div style={{ fontSize: "36px", marginBottom: "8px" }}>🔔</div>
                <div style={{ fontSize: "14px" }}>No notifications yet</div>
              </div>
            ) : notifications.map(n => (
              <div key={n.id} onClick={() => markNotificationRead(n.id)}
                style={{ padding: "14px 18px", borderBottom: "1px solid #f9fafb", cursor: "pointer", background: n.read ? "white" : typeBg(n.type), transition: "background 0.15s" }}>
                <div style={{ display: "flex", gap: "10px" }}>
                  <span style={{ fontSize: "18px", flexShrink: 0, marginTop: "1px" }}>{typeIcon(n.type)}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: n.read ? "500" : "700", fontSize: "13px", color: "#111827", marginBottom: "2px" }}>{n.title}</div>
                    <div style={{ fontSize: "12px", color: "#6b7280", lineHeight: "1.4" }}>{n.message}</div>
                    <div style={{ fontSize: "11px", color: "#9ca3af", marginTop: "4px" }}>{timeAgo(n.time)}</div>
                  </div>
                  {!n.read && <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: typeColor(n.type), flexShrink: 0, marginTop: "5px" }}></span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
