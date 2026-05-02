import React, { useState } from "react";
import { useApp } from "../context/AppContext";

function Modal({ title, desc, onClose, children }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }}>
      <div style={{ background: "white", borderRadius: "16px", padding: "28px", width: "500px", maxHeight: "90vh", overflowY: "auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "4px" }}>
          <h3 style={{ fontWeight: "800", fontSize: "18px", margin: 0 }}>{title}</h3>
          <button style={{ background: "none", border: "none", fontSize: "18px", cursor: "pointer", color: "#999" }} onClick={onClose}>✕</button>
        </div>
        <p style={{ color: "#666", fontSize: "13px", margin: "0 0 20px 0" }}>{desc}</p>
        {children}
      </div>
    </div>
  );
}

export default function InfrastructureAdmin() {
  const { infrastructure, addInfrastructure, updateInfrastructure, deleteInfrastructure } = useApp();
  const [showAdd, setShowAdd] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: "", type: "", location: "", condition: "good", lastInspected: "", details: "" });
  const [loading, setLoading] = useState(false);

  const reset = () => setForm({ name: "", type: "", location: "", condition: "good", lastInspected: "", details: "" });

  const handleSave = async () => {
    if (!form.name) return alert("Infrastructure name required");
    setLoading(true);
    if (editing) await updateInfrastructure(editing.id, form);
    else await addInfrastructure(form);
    reset(); setShowAdd(false); setEditing(null);
    setLoading(false);
  };

  const handleEdit = (i) => { setEditing(i); setForm({ ...i }); };
  const handleDelete = async (id) => { if (window.confirm("Delete this infrastructure?")) await deleteInfrastructure(id); };

  const gc = (c) => {
    const m = { excellent: { bg: "#1a1a1a", color: "white" }, good: { bg: "#f3f4f6", color: "#374151" }, fair: { bg: "#f3f4f6", color: "#374151" }, poor: { bg: "#fee2e2", color: "#dc2626" } };
    return m[c] || m.good;
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div><h1 style={styles.title}>Infrastructure</h1><p style={styles.subtitle}>Monitor and manage city infrastructure assets</p></div>
        <button style={styles.addBtn} onClick={() => { reset(); setShowAdd(true); }}>+ Add Infrastructure</button>
      </div>
      <div style={styles.grid}>
        {infrastructure.map(item => {
          const cs = gc(item.condition);
          return (
            <div key={item.id} style={styles.card}>
              <div style={styles.cardTop}>
                <div style={{ background: "#f5f3ff", borderRadius: "8px", padding: "10px", fontSize: "18px" }}>🔧</div>
                <div style={{ flex: 1 }}>
                  <div style={styles.name}>{item.name}</div>
                  <span style={styles.tag}>{item.type}</span>
                </div>
                <div style={{ display: "flex", gap: "8px" }}>
                  <button style={styles.editBtn} onClick={() => handleEdit(item)}>✏</button>
                  <button style={styles.delBtn} onClick={() => handleDelete(item.id)}>🗑</button>
                </div>
              </div>
              {item.location && <div style={styles.meta}>📍 {item.location}</div>}
              {item.lastInspected && <div style={styles.meta}>📅 Inspected: {item.lastInspected}</div>}
              {item.details && <p style={styles.desc}>{item.details}</p>}
              <div style={{ marginTop: "10px" }}>
                <span style={{ background: cs.bg, color: cs.color, padding: "4px 12px", borderRadius: "6px", fontSize: "12px", fontWeight: "600" }}>Condition: {item.condition}</span>
              </div>
            </div>
          );
        })}
      </div>
      {(showAdd || editing) && (
        <Modal title={editing ? "Edit Infrastructure" : "Add New Infrastructure"} desc="Enter the details for the infrastructure asset" onClose={() => { setShowAdd(false); setEditing(null); reset(); }}>
          {[{ key: "name", label: "Infrastructure Name", ph: "e.g., Main Street Bridge" }, { key: "type", label: "Type", ph: "e.g., Bridge, Road, Water Facility" }, { key: "location", label: "Location", ph: "e.g., Downtown - Main Street" }].map(f => (
            <div key={f.key} style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", fontWeight: "600", marginBottom: "6px", fontSize: "14px" }}>{f.label}</label>
              <input style={styles.input} placeholder={f.ph} value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })} />
            </div>
          ))}
          <div style={{ marginBottom: "16px" }}>
            <label style={{ display: "block", fontWeight: "600", marginBottom: "6px", fontSize: "14px" }}>Condition</label>
            <select style={styles.input} value={form.condition} onChange={e => setForm({ ...form, condition: e.target.value })}>
              <option value="excellent">Excellent</option>
              <option value="good">Good</option>
              <option value="fair">Fair</option>
              <option value="poor">Poor</option>
            </select>
          </div>
          <div style={{ marginBottom: "16px" }}>
            <label style={{ display: "block", fontWeight: "600", marginBottom: "6px", fontSize: "14px" }}>Last Inspection Date</label>
            <input type="date" style={styles.input} value={form.lastInspected} onChange={e => setForm({ ...form, lastInspected: e.target.value })} />
          </div>
          <div style={{ marginBottom: "16px" }}>
            <label style={{ display: "block", fontWeight: "600", marginBottom: "6px", fontSize: "14px" }}>Details</label>
            <textarea style={{ ...styles.input, minHeight: "80px", resize: "vertical", fontFamily: "inherit" }} placeholder="Additional information..." value={form.details} onChange={e => setForm({ ...form, details: e.target.value })} />
          </div>
          <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end" }}>
            <button style={styles.cancelBtn} onClick={() => { setShowAdd(false); setEditing(null); reset(); }}>Cancel</button>
            <button style={styles.saveBtn} onClick={handleSave} disabled={loading}>{loading ? "Saving..." : editing ? "Update Infrastructure" : "Add Infrastructure"}</button>
          </div>
        </Modal>
      )}
    </div>
  );
}

const styles = {
  container: { padding: "24px", fontFamily: "'Segoe UI', sans-serif" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "24px" },
  title: { fontSize: "28px", fontWeight: "800", margin: "0 0 4px 0" },
  subtitle: { color: "#666", margin: 0, fontSize: "14px" },
  addBtn: { background: "#1a1a1a", color: "white", border: "none", padding: "10px 20px", borderRadius: "8px", fontSize: "14px", fontWeight: "700", cursor: "pointer" },
  grid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" },
  card: { background: "white", borderRadius: "12px", padding: "20px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" },
  cardTop: { display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" },
  name: { fontWeight: "700", fontSize: "15px", marginBottom: "4px" },
  tag: { background: "#f3f4f6", padding: "2px 8px", borderRadius: "4px", fontSize: "11px", color: "#555" },
  meta: { fontSize: "13px", color: "#888", marginBottom: "4px" },
  desc: { color: "#555", fontSize: "13px", margin: "8px 0" },
  editBtn: { background: "none", border: "none", cursor: "pointer", fontSize: "16px", padding: "4px" },
  delBtn: { background: "none", border: "none", cursor: "pointer", fontSize: "16px", padding: "4px", color: "#dc2626" },
  input: { width: "100%", padding: "10px 12px", border: "1px solid #e5e7eb", borderRadius: "8px", fontSize: "14px", outline: "none", boxSizing: "border-box" },
  cancelBtn: { padding: "10px 20px", border: "1px solid #e5e7eb", borderRadius: "8px", background: "white", cursor: "pointer", fontSize: "14px" },
  saveBtn: { padding: "10px 20px", background: "#1a1a1a", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "14px", fontWeight: "700" },
};
