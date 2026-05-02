import React from "react";
import { useApp } from "../context/AppContext";

export default function ManageCityInfo() {
  const { publicServices, infrastructure, amenities, feedback, issues } = useApp();
  const avgRating = amenities.length ? (amenities.reduce((a, b) => a + (b.rating || 0), 0) / amenities.length).toFixed(1) : "0.0";
  const pending = issues.filter(i => i.status === "pending").length;
  const gc = (c) => c === "excellent" ? "#7c3aed" : c === "good" ? "#374151" : c === "fair" ? "#f59e0b" : "#dc2626";
  const catDist = publicServices.reduce((acc, s) => { acc[s.category] = (acc[s.category] || 0) + 1; return acc; }, {});

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Manage City Information</h1>
      <p style={styles.subtitle}>Overview of all city data, services, and infrastructure</p>
      <div style={styles.statsGrid}>
        {[
          { label: "Total Public Services", val: publicServices.length, sub: `${publicServices.filter(s => s.status === "operational").length} operational`, color: "#7c3aed", icon: "🏛" },
          { label: "Infrastructure Assets", val: infrastructure.length, sub: "Monitored locations", color: "#7c3aed", icon: "🔧" },
          { label: "City Amenities", val: amenities.length, sub: `${avgRating} avg rating`, color: "#7c3aed", icon: "📍" },
          { label: "Community Feedback", val: feedback.length, sub: `${pending} pending issues`, color: "#f97316", icon: "👥" },
        ].map((s, i) => (
          <div key={i} style={{ ...styles.statCard, borderLeft: `4px solid ${s.color}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
              <span style={{ fontSize: "12px", color: "#666", fontWeight: "600" }}>{s.label}</span>
              <span style={{ fontSize: "22px" }}>{s.icon}</span>
            </div>
            <div style={{ fontSize: "32px", fontWeight: "800", margin: "4px 0" }}>{s.val}</div>
            <div style={{ fontSize: "12px", color: "#888" }}>{s.sub}</div>
          </div>
        ))}
      </div>
      <div style={styles.gridTwo}>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>🏛 Public Services Overview</h3>
          {publicServices.map(s => (
            <div key={s.id} style={styles.listItem}>
              <div><div style={styles.itemName}>{s.name}</div><div style={styles.itemSub}>{s.category}</div></div>
              <span style={{ background: s.status === "operational" ? "#1a1a1a" : "#f3f4f6", color: s.status === "operational" ? "white" : "#374151", padding: "4px 10px", borderRadius: "6px", fontSize: "12px", fontWeight: "600" }}>{s.status}</span>
            </div>
          ))}
        </div>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>🔧 Infrastructure Overview</h3>
          {infrastructure.map(i => (
            <div key={i.id} style={styles.listItem}>
              <div><div style={styles.itemName}>{i.name}</div><div style={styles.itemSub}>{i.type}</div></div>
              <span style={{ color: gc(i.condition), fontSize: "13px", fontWeight: "600" }}>{i.condition}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={styles.gridTwo}>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>📍 City Amenities</h3>
          {amenities.map(a => (
            <div key={a.id} style={styles.listItem}>
              <div><div style={styles.itemName}>{a.name}</div><div style={styles.itemSub}>{a.category}</div></div>
              <span style={{ color: "#f59e0b", fontWeight: "700", fontSize: "14px" }}>📈 {a.rating}</span>
            </div>
          ))}
        </div>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>👥 Recent Community Feedback</h3>
          {feedback.slice(0, 3).map(fb => (
            <div key={fb.id} style={{ position: "relative", paddingBottom: "12px", marginBottom: "12px", borderBottom: "1px solid #f3f4f6" }}>
              <div style={styles.itemName}>{fb.amenityName}</div>
              <div style={{ color: "#f59e0b", fontSize: "14px", margin: "4px 0" }}>{"★".repeat(fb.rating)}{"☆".repeat(5 - fb.rating)}</div>
              <div style={{ fontSize: "13px", color: "#555" }}>{fb.comment}</div>
              <div style={{ fontSize: "12px", color: "#aaa" }}>📅 {fb.date}</div>
              <span style={{ position: "absolute", top: 0, right: 0, background: "#f3f4f6", padding: "2px 8px", borderRadius: "6px", fontSize: "12px", fontWeight: "700" }}>{fb.rating}/5</span>
            </div>
          ))}
        </div>
      </div>
      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Service Categories Distribution</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px" }}>
          {Object.entries(catDist).map(([cat, count]) => (
            <div key={cat} style={{ background: "#f9fafb", borderRadius: "8px", padding: "16px" }}>
              <div style={{ fontSize: "13px", color: "#555", marginBottom: "4px" }}>{cat}</div>
              <div style={{ fontSize: "28px", fontWeight: "800" }}>{count}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { padding: "24px", fontFamily: "'Segoe UI', sans-serif" },
  title: { fontSize: "28px", fontWeight: "800", margin: "0 0 4px 0" },
  subtitle: { color: "#666", margin: "0 0 24px 0", fontSize: "14px" },
  statsGrid: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: "16px", marginBottom: "24px" },
  statCard: { background: "white", borderRadius: "12px", padding: "20px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" },
  gridTwo: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" },
  card: { background: "white", borderRadius: "12px", padding: "20px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", marginBottom: "16px" },
  cardTitle: { fontWeight: "700", fontSize: "15px", margin: "0 0 16px 0" },
  listItem: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #f3f4f6" },
  itemName: { fontWeight: "600", fontSize: "14px" },
  itemSub: { fontSize: "12px", color: "#888" },
};
