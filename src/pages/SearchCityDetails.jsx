import React, { useState } from "react";
import { useApp } from "../context/AppContext";

export default function SearchCityDetails() {
  const { publicServices, infrastructure, amenities } = useApp();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [activeTab, setActiveTab] = useState("services");

  const filter = (items) => items.filter(item => {
    const name = (item.name || "").toLowerCase();
    const cat = (item.category || item.type || "").toLowerCase();
    const matchSearch = name.includes(search.toLowerCase()) || cat.includes(search.toLowerCase());
    const matchCat = category === "All Categories" || cat === category.toLowerCase();
    return matchSearch && matchCat;
  });

  const badge = (val) => {
    const map = { operational: { bg: "#1a1a1a", color: "white" }, maintenance: { bg: "#f3f4f6", color: "#374151" }, excellent: { bg: "#1a1a1a", color: "white" }, good: { bg: "#f3f4f6", color: "#374151" }, fair: { bg: "#f3f4f6", color: "#374151" } };
    const c = map[val] || map.good;
    return <span style={{ background: c.bg, color: c.color, padding: "4px 10px", borderRadius: "6px", fontSize: "12px", fontWeight: "600" }}>{val}</span>;
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Search City Details</h1>
      <p style={styles.subtitle}>Browse and search city services, infrastructure, and amenities</p>
      <div style={styles.searchBox}>
        <div style={{ position: "relative", marginBottom: "12px" }}>
          <span style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)" }}>🔍</span>
          <input style={styles.searchInput} placeholder="Search by service name, location, or category..."
            value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span>⚙</span>
          <select style={styles.select} value={category} onChange={e => setCategory(e.target.value)}>
            {["All Categories","Education","Healthcare","Transportation","Recreation","Sports","Shopping","Bridge","Water Facility","Electrical"].map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
      </div>
      <div style={styles.tabs}>
        {[{ id: "services", label: `Public Services (${publicServices.length})` }, { id: "infrastructure", label: `Infrastructure (${infrastructure.length})` }, { id: "amenities", label: `Amenities (${amenities.length})` }].map(tab => (
          <button key={tab.id} style={{ ...styles.tab, ...(activeTab === tab.id ? styles.tabActive : {}) }} onClick={() => setActiveTab(tab.id)}>{tab.label}</button>
        ))}
      </div>
      <div style={styles.results}>
        {activeTab === "services" && filter(publicServices).map(s => (
          <div key={s.id} style={styles.card}>
            <div style={styles.cardHeader}>
              <div style={{ ...styles.iconWrap, background: "#f5f3ff" }}>🏛</div>
              <div style={{ flex: 1 }}>
                <div style={styles.cardName}>{s.name}</div>
                <span style={styles.tag}>{s.category}</span>
              </div>
              {badge(s.status)}
            </div>
            <p style={styles.cardDesc}>{s.description}</p>
            <div style={styles.cardInfo}><span>📞 {s.contact}</span><span>🕐 {s.operatingHours}</span></div>
          </div>
        ))}
        {activeTab === "infrastructure" && filter(infrastructure).map(i => (
          <div key={i.id} style={styles.card}>
            <div style={styles.cardHeader}>
              <div style={{ ...styles.iconWrap, background: "#f5f3ff" }}>🔧</div>
              <div style={{ flex: 1 }}>
                <div style={styles.cardName}>{i.name}</div>
                <span style={styles.tag}>{i.type}</span>
              </div>
              {badge(i.condition)}
            </div>
            <div style={styles.cardInfo}><span>📍 {i.location}</span><span>📅 Last inspected: {i.lastInspected}</span></div>
            <p style={styles.cardDesc}>{i.details}</p>
          </div>
        ))}
        {activeTab === "amenities" && filter(amenities).map(a => (
          <div key={a.id} style={styles.card}>
            <div style={styles.cardHeader}>
              <div style={{ ...styles.iconWrap, background: "#f5f3ff" }}>📍</div>
              <div style={{ flex: 1 }}>
                <div style={styles.cardName}>{a.name}</div>
                <span style={styles.tag}>{a.category}</span>
              </div>
            </div>
            <p style={styles.cardDesc}>{a.description}</p>
            <div style={styles.cardInfo}><span>📍 {a.address}</span></div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "10px" }}>
              <span style={{ color: "#f59e0b", fontSize: "16px" }}>{"★".repeat(Math.round(a.rating || 0))}{"☆".repeat(5 - Math.round(a.rating || 0))}</span>
              <span style={{ fontWeight: "700" }}>{a.rating} /5</span>
              {a.accessible && <span style={{ color: "#7c3aed", fontSize: "12px", fontWeight: "600", marginLeft: "auto" }}>♿ Accessible</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: { padding: "24px", fontFamily: "'Segoe UI', sans-serif" },
  title: { fontSize: "28px", fontWeight: "800", margin: "0 0 4px 0" },
  subtitle: { color: "#666", margin: "0 0 24px 0", fontSize: "14px" },
  searchBox: { background: "linear-gradient(135deg, #f5f3ff, #f5f3ff)", borderRadius: "12px", padding: "20px", marginBottom: "20px" },
  searchInput: { width: "100%", padding: "12px 12px 12px 44px", border: "1px solid #e5e7eb", borderRadius: "10px", fontSize: "14px", outline: "none", background: "white", boxSizing: "border-box" },
  select: { padding: "8px 12px", border: "1px solid #e5e7eb", borderRadius: "8px", fontSize: "14px", background: "white", outline: "none", cursor: "pointer" },
  tabs: { display: "flex", gap: "4px", marginBottom: "20px", background: "#f3f4f6", borderRadius: "10px", padding: "4px" },
  tab: { flex: 1, padding: "10px", border: "none", borderRadius: "8px", background: "transparent", cursor: "pointer", fontSize: "13px", fontWeight: "600", color: "#555" },
  tabActive: { background: "white", color: "#1a1a1a", boxShadow: "0 2px 4px rgba(0,0,0,0.08)" },
  results: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px" },
  card: { background: "white", borderRadius: "12px", padding: "20px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" },
  cardHeader: { display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" },
  iconWrap: { borderRadius: "8px", padding: "10px", fontSize: "18px" },
  cardName: { fontWeight: "700", fontSize: "15px", marginBottom: "4px" },
  tag: { background: "#f3f4f6", padding: "2px 8px", borderRadius: "4px", fontSize: "11px", color: "#555" },
  cardDesc: { color: "#555", fontSize: "13px", margin: "8px 0" },
  cardInfo: { display: "flex", flexDirection: "column", gap: "4px", fontSize: "13px", color: "#888" },
};
