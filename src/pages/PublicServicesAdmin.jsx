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

export default function PublicServicesAdmin() {
  const { publicServices, addService, updateService, deleteService } = useApp();
  const [showAdd, setShowAdd] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: "", category: "", description: "", contact: "", operatingHours: "", status: "operational" });
  const [loading, setLoading] = useState(false);

  const reset = () => setForm({ name: "", category: "", description: "", contact: "", operatingHours: "", status: "operational" });

  const handleSave = async () => {
    if (!form.name) return alert("Service name required");
    setLoading(true);
    if (editing) await updateService(editing.id, form);
    else await addService(form);
    reset(); setShowAdd(false); setEditing(null);
    setLoading(false);
  };

  const handleEdit = (s) => { setEditing(s); setForm({ ...s }); };
  const handleDelete = async (id) => { if (window.confirm("Delete this service?")) await deleteService(id); };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div><h1 style={styles.title}>Public Services</h1><p style={styles.subtitle}>Manage city public services and facilities</p></div>
        <button style={styles.addBtn} onClick={() => { reset(); setShowAdd(true); }}>+ Add Service</button>
      </div>
      <div style={styles.grid}>
        {publicServices.map(s => (
          <div key={s.id} style={styles.card}>
            <div style={styles.cardTop}>
              <div style={{ background: "#f5f3ff", borderRadius: "8px", padding: "10px", fontSize: "18px" }}>🏛</div>
              <div style={{ flex: 1 }}>
                <div style={styles.name}>{s.name}</div>
                <span style={styles.tag}>{s.category}</span>
              </div>
            </div>
            <p style={styles.desc}>{s.description}</p>
            {s.contact && <div style={styles.meta}>📞 {s.contact}</div>}
            {s.operatingHours && <div style={styles.meta}>🕐 {s.operatingHours}</div>}
            <div style={styles.cardFooter}>
              <span style={{ background: s.status === "operational" ? "#1a1a1a" : "#f3f4f6", color: s.status === "operational" ? "white" : "#374151", padding: "4px 10px", borderRadius: "6px", fontSize: "12px", fontWeight: "600" }}>{s.status}</span>
              <div style={{ display: "flex", gap: "8px" }}>
                <button style={styles.editBtn} onClick={() => handleEdit(s)}>✏</button>
                <button style={styles.delBtn} onClick={() => handleDelete(s.id)}>🗑</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {(showAdd || editing) && (
        <Modal title={editing ? "Edit Service" : "Add New Service"} desc="Enter the details for the service" onClose={() => { setShowAdd(false); setEditing(null); reset(); }}>
          {[{ key: "name", label: "Service Name", ph: "e.g., City Public Library" }, { key: "category", label: "Category", ph: "e.g., Education, Healthcare" }, { key: "contact", label: "Contact", ph: "e.g., (555) 123-4567" }, { key: "operatingHours", label: "Operating Hours", ph: "e.g., Mon-Fri: 9AM-5PM" }].map(f => (
            <div key={f.key} style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", fontWeight: "600", marginBottom: "6px", fontSize: "14px" }}>{f.label}</label>
              <input style={styles.input} placeholder={f.ph} value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })} />
            </div>
          ))}
          <div style={{ marginBottom: "16px" }}>
            <label style={{ display: "block", fontWeight: "600", marginBottom: "6px", fontSize: "14px" }}>Description</label>
            <textarea style={{ ...styles.input, minHeight: "80px", resize: "vertical", fontFamily: "inherit" }} placeholder="Describe the service..." value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
          </div>
          <div style={{ marginBottom: "16px" }}>
            <label style={{ display: "block", fontWeight: "600", marginBottom: "6px", fontSize: "14px" }}>Status</label>
            <select style={styles.input} value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
              <option value="operational">Operational</option>
              <option value="maintenance">Maintenance</option>
              <option value="closed">Closed</option>
            </select>
          </div>
          <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end" }}>
            <button style={styles.cancelBtn} onClick={() => { setShowAdd(false); setEditing(null); reset(); }}>Cancel</button>
            <button style={styles.saveBtn} onClick={handleSave} disabled={loading}>{loading ? "Saving..." : editing ? "Update Service" : "Add Service"}</button>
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
  grid: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px" },
  card: { background: "white", borderRadius: "12px", padding: "20px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" },
  cardTop: { display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" },
  name: { fontWeight: "700", fontSize: "15px", marginBottom: "4px" },
  tag: { background: "#f3f4f6", padding: "2px 8px", borderRadius: "4px", fontSize: "11px", color: "#555" },
  desc: { color: "#666", fontSize: "13px", margin: "0 0 10px 0" },
  meta: { fontSize: "13px", color: "#888", marginBottom: "4px" },
  cardFooter: { display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "12px" },
  editBtn: { background: "none", border: "none", cursor: "pointer", fontSize: "16px", padding: "4px" },
  delBtn: { background: "none", border: "none", cursor: "pointer", fontSize: "16px", padding: "4px", color: "#dc2626" },
  input: { width: "100%", padding: "10px 12px", border: "1px solid #e5e7eb", borderRadius: "8px", fontSize: "14px", outline: "none", boxSizing: "border-box" },
  cancelBtn: { padding: "10px 20px", border: "1px solid #e5e7eb", borderRadius: "8px", background: "white", cursor: "pointer", fontSize: "14px" },
  saveBtn: { padding: "10px 20px", background: "#1a1a1a", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "14px", fontWeight: "700" },
};
