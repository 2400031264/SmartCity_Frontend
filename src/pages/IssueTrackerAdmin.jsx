import React, { useState } from "react";
import { useApp } from "../context/AppContext";

export default function IssueTrackerAdmin() {
  const { issues, updateIssueStatus } = useApp();
  const [filter, setFilter] = useState("all");
  const [updating, setUpdating] = useState(null);

  const filtered = filter === "all" ? issues : issues.filter(i => i.status === filter);
  const sc = s => s === "pending" ? "#f97316" : s === "in-progress" ? "#7c3aed" : "#7c3aed";
  const sb = s => s === "pending" ? "#fff7ed" : s === "in-progress" ? "#f5f3ff" : "#f5f3ff";

  const handleStatus = async (id, status) => {
    setUpdating(id);
    await updateIssueStatus(id, status);
    setUpdating(null);
  };

  return (
    <div style={{ padding: "24px", fontFamily: "'Segoe UI', sans-serif" }}>
      <h1 style={{ fontSize: "26px", fontWeight: "800", margin: "0 0 4px 0" }}>⚠ Issue Tracker</h1>
      <p style={{ color: "#6b7280", margin: "0 0 20px 0" }}>Manage and resolve citizen-reported issues</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "14px", marginBottom: "20px" }}>
        {["pending", "in-progress", "resolved"].map(s => (
          <div key={s} style={{ background: "white", borderRadius: "12px", padding: "18px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", borderLeft: `4px solid ${sc(s)}` }}>
            <div style={{ fontSize: "12px", color: "#6b7280", fontWeight: "600", textTransform: "capitalize" }}>{s}</div>
            <div style={{ fontSize: "32px", fontWeight: "800", color: sc(s) }}>{issues.filter(i => i.status === s).length}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
        {["all", "pending", "in-progress", "resolved"].map(f => (
          <button key={f} onClick={() => setFilter(f)}
            style={{ padding: "8px 16px", borderRadius: "7px", border: "none", cursor: "pointer", fontSize: "13px", fontWeight: "600", background: filter === f ? "linear-gradient(135deg,#7c3aed,#7c3aed)" : "#f3f4f6", color: filter === f ? "white" : "#374151" }}>
            {f === "all" ? "All Issues" : f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <div style={{ background: "white", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", overflow: "hidden" }}>
        {filtered.length === 0 ? (
          <div style={{ padding: "40px", textAlign: "center", color: "#9ca3af" }}>No issues found</div>
        ) : filtered.map((issue, idx) => (
          <div key={issue.id} style={{ padding: "16px 20px", borderBottom: "1px solid #f3f4f6", display: "flex", gap: "14px", alignItems: "flex-start", background: idx % 2 === 0 ? "white" : "#fafafa" }}>
            <div style={{ background: sb(issue.status), padding: "10px", borderRadius: "8px", fontSize: "18px" }}>🔧</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <div style={{ fontWeight: "700", fontSize: "14px", marginBottom: "2px" }}>{issue.title || issue.description?.slice(0, 50)}</div>
                  <div style={{ fontSize: "12px", color: "#6b7280" }}>📍 {issue.location} • {issue.date || issue.createdAt}</div>
                </div>
                <span style={{ background: sb(issue.status), color: sc(issue.status), padding: "3px 10px", borderRadius: "20px", fontSize: "11px", fontWeight: "700", flexShrink: 0 }}>{issue.status}</span>
              </div>
            </div>
            <div style={{ display: "flex", gap: "6px", flexShrink: 0 }}>
              {issue.status !== "in-progress" && (
                <button onClick={() => handleStatus(issue.id, "in-progress")} disabled={updating === issue.id}
                  style={{ background: "#f5f3ff", color: "#7c3aed", border: "none", borderRadius: "6px", padding: "6px 12px", cursor: "pointer", fontSize: "12px", fontWeight: "600" }}>
                  In Progress
                </button>
              )}
              {issue.status !== "resolved" && (
                <button onClick={() => handleStatus(issue.id, "resolved")} disabled={updating === issue.id}
                  style={{ background: "#f5f3ff", color: "#7c3aed", border: "none", borderRadius: "6px", padding: "6px 12px", cursor: "pointer", fontSize: "12px", fontWeight: "600" }}>
                  ✅ Resolve
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
