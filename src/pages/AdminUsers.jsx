import React, { useEffect, useState } from "react";
import { useApp } from "../context/AppContext";

export default function AdminUsers() {
  const { adminUsers, loadAdminUsers, sendEmailToUser } = useApp();
  const [filter, setFilter] = useState("all"); // all | online
  const [search, setSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [emailSubject, setEmailSubject] = useState("");
  const [emailMessage, setEmailMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    loadAdminUsers().finally(() => setLoading(false));
    const interval = setInterval(() => loadAdminUsers(), 15000); // refresh every 15s
    return () => clearInterval(interval);
  }, []);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 4000);
  };

  const filtered = adminUsers.filter(u => {
    const matchRole = filter === "all" || (filter === "online" && u.online) || (filter === "users" && u.role === "USER") || (filter === "admins" && u.role === "ADMIN");
    const matchSearch = !search || u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    return matchRole && matchSearch;
  });

  const onlineCount = adminUsers.filter(u => u.online).length;
  const userCount = adminUsers.filter(u => u.role === "USER").length;

  const handleSendEmail = async () => {
    if (!emailSubject.trim() || !emailMessage.trim()) {
      showToast("Please enter both subject and message.", "error");
      return;
    }
    setSending(true);
    const res = await sendEmailToUser(selectedUser.id, emailSubject, emailMessage);
    setSending(false);
    if (res.success) {
      showToast(`✅ Email sent to ${selectedUser.email}`);
      setSelectedUser(null);
      setEmailSubject("");
      setEmailMessage("");
    } else {
      showToast("Failed to send email: " + res.message, "error");
    }
  };

  const formatDate = (dt) => {
    if (!dt) return "Never";
    return new Date(dt).toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div style={{ padding: "24px", fontFamily: "'Segoe UI', sans-serif", position: "relative" }}>
      {/* Toast */}
      {toast && (
        <div style={{ position: "fixed", top: "20px", right: "20px", zIndex: 9999, background: toast.type === "error" ? "#fee2e2" : "#f5f3ff", border: `1px solid ${toast.type === "error" ? "#fca5a5" : "#86efac"}`, color: toast.type === "error" ? "#dc2626" : "#7c3aed", padding: "12px 20px", borderRadius: "10px", fontWeight: "600", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", fontSize: "14px" }}>
          {toast.msg}
        </div>
      )}

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "24px" }}>
        <div>
          <h1 style={{ fontSize: "26px", fontWeight: "800", margin: "0 0 4px 0" }}>👥 User Management</h1>
          <p style={{ color: "#6b7280", margin: 0, fontSize: "14px" }}>Monitor logged-in users and send direct communications</p>
        </div>
        <button onClick={() => { setLoading(true); loadAdminUsers().finally(() => setLoading(false)); }}
          style={{ background: "linear-gradient(135deg,#7c3aed,#7c3aed)", color: "white", border: "none", borderRadius: "8px", padding: "10px 18px", cursor: "pointer", fontWeight: "600", fontSize: "13px" }}>
          🔄 Refresh
        </button>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "14px", marginBottom: "24px" }}>
        {[
          { label: "Total Users", val: adminUsers.length, icon: "👥", color: "#7c3aed", bg: "#f5f3ff" },
          { label: "Online Now", val: onlineCount, icon: "🟢", color: "#7c3aed", bg: "#f5f3ff" },
          { label: "Regular Users", val: userCount, icon: "👤", color: "#7c3aed", bg: "#f5f3ff" },
          { label: "Admins", val: adminUsers.length - userCount, icon: "🛡", color: "#f97316", bg: "#fff7ed" },
        ].map(s => (
          <div key={s.label} style={{ background: "white", borderRadius: "12px", padding: "18px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", borderLeft: `4px solid ${s.color}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: "13px", color: "#6b7280", fontWeight: "600", marginBottom: "4px" }}>{s.label}</div>
                <div style={{ fontSize: "32px", fontWeight: "800", color: s.color }}>{s.val}</div>
              </div>
              <div style={{ fontSize: "28px", background: s.bg, padding: "10px", borderRadius: "10px" }}>{s.icon}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters + Search */}
      <div style={{ background: "white", borderRadius: "12px", padding: "16px 20px", marginBottom: "16px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", display: "flex", gap: "12px", alignItems: "center", flexWrap: "wrap" }}>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍 Search by name or email..."
          style={{ flex: 1, minWidth: "200px", padding: "9px 14px", border: "1px solid #e5e7eb", borderRadius: "8px", fontSize: "14px", outline: "none" }} />
        {[
          { id: "all", label: "All Users" },
          { id: "online", label: "🟢 Online" },
          { id: "users", label: "Regular Users" },
          { id: "admins", label: "Admins" },
        ].map(f => (
          <button key={f.id} onClick={() => setFilter(f.id)}
            style={{ padding: "9px 16px", borderRadius: "8px", border: "none", cursor: "pointer", fontSize: "13px", fontWeight: "600", background: filter === f.id ? "linear-gradient(135deg,#7c3aed,#7c3aed)" : "#f3f4f6", color: filter === f.id ? "white" : "#374151" }}>
            {f.label}
          </button>
        ))}
      </div>

      {/* Users Table */}
      <div style={{ background: "white", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#f9fafb", borderBottom: "1px solid #e5e7eb" }}>
              {["User", "Role", "Status", "Last Login", "Joined", "Actions"].map(h => (
                <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontSize: "12px", fontWeight: "700", color: "#6b7280", textTransform: "uppercase", letterSpacing: "0.05em" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="6" style={{ padding: "40px", textAlign: "center", color: "#9ca3af" }}>⏳ Loading users...</td></tr>
            ) : filtered.length === 0 ? (
              <tr><td colSpan="6" style={{ padding: "40px", textAlign: "center", color: "#9ca3af" }}>No users found</td></tr>
            ) : filtered.map((user, idx) => (
              <tr key={user.id} style={{ borderBottom: "1px solid #f3f4f6", background: idx % 2 === 0 ? "white" : "#fafafa" }}>
                <td style={{ padding: "14px 16px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <div style={{ width: "38px", height: "38px", borderRadius: "50%", background: "linear-gradient(135deg,#7c3aed,#7c3aed)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: "700", fontSize: "14px", flexShrink: 0 }}>
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div style={{ fontWeight: "600", fontSize: "14px" }}>{user.name}</div>
                      <div style={{ fontSize: "12px", color: "#9ca3af" }}>{user.email}</div>
                    </div>
                  </div>
                </td>
                <td style={{ padding: "14px 16px" }}>
                  <span style={{ background: user.role === "ADMIN" ? "#fef3c7" : "#f5f3ff", color: user.role === "ADMIN" ? "#d97706" : "#7c3aed", padding: "3px 10px", borderRadius: "20px", fontSize: "11px", fontWeight: "700" }}>
                    {user.role === "ADMIN" ? "🛡 Admin" : "👤 User"}
                  </span>
                </td>
                <td style={{ padding: "14px 16px" }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "5px", background: user.online ? "#f5f3ff" : "#f3f4f6", color: user.online ? "#7c3aed" : "#9ca3af", padding: "3px 10px", borderRadius: "20px", fontSize: "12px", fontWeight: "600" }}>
                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: user.online ? "#7c3aed" : "#9ca3af", display: "inline-block" }}></span>
                    {user.online ? "Online" : "Offline"}
                  </span>
                </td>
                <td style={{ padding: "14px 16px", fontSize: "13px", color: "#6b7280" }}>{formatDate(user.lastLoginAt)}</td>
                <td style={{ padding: "14px 16px", fontSize: "13px", color: "#6b7280" }}>{formatDate(user.createdAt)}</td>
                <td style={{ padding: "14px 16px" }}>
                  <button onClick={() => { setSelectedUser(user); setEmailSubject(""); setEmailMessage(""); }}
                    style={{ background: "linear-gradient(135deg,#7c3aed,#7c3aed)", color: "white", border: "none", borderRadius: "7px", padding: "7px 14px", cursor: "pointer", fontSize: "12px", fontWeight: "600" }}>
                    📧 Send Mail
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Send Email Modal */}
      {selectedUser && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: "20px" }}>
          <div style={{ background: "white", borderRadius: "16px", padding: "32px", width: "100%", maxWidth: "520px", boxShadow: "0 20px 50px rgba(0,0,0,0.2)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <h2 style={{ margin: 0, fontSize: "20px", fontWeight: "800" }}>📧 Send Email</h2>
              <button onClick={() => setSelectedUser(null)} style={{ background: "#f3f4f6", border: "none", borderRadius: "50%", width: "32px", height: "32px", cursor: "pointer", fontSize: "16px" }}>✕</button>
            </div>

            <div style={{ background: "#f5f3ff", borderRadius: "10px", padding: "14px", marginBottom: "20px", display: "flex", alignItems: "center", gap: "10px" }}>
              <div style={{ width: "42px", height: "42px", borderRadius: "50%", background: "linear-gradient(135deg,#7c3aed,#7c3aed)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: "700", fontSize: "16px", flexShrink: 0 }}>
                {selectedUser.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <div style={{ fontWeight: "700", fontSize: "15px" }}>{selectedUser.name}</div>
                <div style={{ fontSize: "13px", color: "#6b7280" }}>{selectedUser.email}</div>
              </div>
              <span style={{ marginLeft: "auto", background: selectedUser.online ? "#f5f3ff" : "#f3f4f6", color: selectedUser.online ? "#7c3aed" : "#9ca3af", padding: "3px 10px", borderRadius: "20px", fontSize: "11px", fontWeight: "600" }}>
                {selectedUser.online ? "🟢 Online" : "⚫ Offline"}
              </span>
            </div>

            <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "#374151", marginBottom: "6px" }}>Email Subject *</label>
            <input value={emailSubject} onChange={e => setEmailSubject(e.target.value)}
              placeholder="e.g. Account Update, Service Notification..."
              style={{ width: "100%", padding: "10px 14px", border: "1px solid #e5e7eb", borderRadius: "8px", fontSize: "14px", outline: "none", marginBottom: "16px", boxSizing: "border-box" }} />

            <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "#374151", marginBottom: "6px" }}>Message *</label>
            <textarea value={emailMessage} onChange={e => setEmailMessage(e.target.value)}
              placeholder="Type your message to the user here..."
              rows={5}
              style={{ width: "100%", padding: "10px 14px", border: "1px solid #e5e7eb", borderRadius: "8px", fontSize: "14px", outline: "none", resize: "vertical", fontFamily: "inherit", boxSizing: "border-box", marginBottom: "20px" }} />

            <div style={{ display: "flex", gap: "10px" }}>
              <button onClick={() => setSelectedUser(null)}
                style={{ flex: 1, padding: "11px", background: "#f3f4f6", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "600", fontSize: "14px" }}>
                Cancel
              </button>
              <button onClick={handleSendEmail} disabled={sending}
                style={{ flex: 2, padding: "11px", background: sending ? "#9ca3af" : "linear-gradient(135deg,#7c3aed,#7c3aed)", color: "white", border: "none", borderRadius: "8px", cursor: sending ? "not-allowed" : "pointer", fontWeight: "700", fontSize: "14px" }}>
                {sending ? "⏳ Sending..." : "📧 Send Email"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
