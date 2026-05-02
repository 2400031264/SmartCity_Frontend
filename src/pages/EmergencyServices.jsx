import React, { useState } from "react";

const services = [
  { name:"Police Control Room",   number:"100",    dept:"Hyderabad Police",   status:"active", icon:"👮", color:"#4f46e5" },
  { name:"Fire Department",       number:"101",    dept:"City Fire Brigade",  status:"active", icon:"🚒", color:"#ef4444" },
  { name:"Ambulance Service",     number:"108",    dept:"Emergency Medical",  status:"active", icon:"🚑", color:"#10b981" },
  { name:"Disaster Management",   number:"1070",   dept:"NDRF Unit",          status:"active", icon:"⛑️", color:"#f97316" },
  { name:"Women Helpline",        number:"181",    dept:"State Police",       status:"active", icon:"🆘", color:"#8b5cf6" },
  { name:"Child Helpline",        number:"1098",   dept:"Social Welfare",     status:"active", icon:"👶", color:"#0ea5e9" },
  { name:"Electricity Emergency", number:"1912",   dept:"TSSPDCL",            status:"active", icon:"⚡", color:"#f59e0b" },
  { name:"Water Emergency",       number:"155313", dept:"HMWS&SB",            status:"active", icon:"💧", color:"#06b6d4" },
];

export default function EmergencyServices() {
  const [hoveredCard, setHoveredCard] = useState(null);

  return (
    <div style={{ padding:"28px", fontFamily:"'Segoe UI',sans-serif", background:"#f8f7ff", minHeight:"100vh" }}>

      {/* Hero Banner */}
      <div style={{ background:"linear-gradient(135deg,#7f1d1d,#dc2626,#ef4444)", borderRadius:"20px", padding:"36px", color:"white", marginBottom:"24px", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", right:"-50px", top:"-50px", width:"200px", height:"200px", borderRadius:"50%", background:"rgba(255,255,255,0.05)" }} />
        <div style={{ position:"absolute", right:"100px", bottom:"-70px", width:"160px", height:"160px", borderRadius:"50%", background:"rgba(255,255,255,0.07)" }} />
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:"20px" }}>
          <div>
            <div style={{ fontSize:"12px", opacity:0.7, letterSpacing:"2px", textTransform:"uppercase", marginBottom:"8px" }}>24/7 Emergency</div>
            <h1 style={{ margin:"0 0 8px 0", fontSize:"30px", fontWeight:"800" }}>🚨 Emergency Services</h1>
            <p style={{ margin:0, opacity:0.85, fontSize:"14px" }}>All emergency contact numbers — always available, always ready</p>
          </div>
          {/* Big 112 button */}
          <a href="tel:112" style={{ background:"white", color:"#dc2626", borderRadius:"16px", padding:"20px 36px", textDecoration:"none", textAlign:"center", boxShadow:"0 8px 24px rgba(0,0,0,0.2)" }}>
            <div style={{ fontSize:"36px", fontWeight:"900", lineHeight:1 }}>112</div>
            <div style={{ fontSize:"12px", fontWeight:"700", marginTop:"4px" }}>National Emergency</div>
          </a>
        </div>
      </div>

      {/* Alert Banner */}
      <div style={{ background:"#fef2f2", border:"1px solid #fca5a5", borderRadius:"12px", padding:"16px 20px", marginBottom:"24px", display:"flex", gap:"12px", alignItems:"center" }}>
        <span style={{ fontSize:"22px" }}>⚠️</span>
        <div>
          <span style={{ fontWeight:"700", color:"#dc2626", fontSize:"14px" }}>Life-threatening emergency? </span>
          <span style={{ color:"#dc2626", fontSize:"14px" }}>Call <strong>112</strong> immediately — India's unified emergency number, available 24/7.</span>
        </div>
      </div>

      {/* Services Grid */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"16px" }}>
        {services.map(s => (
          <div key={s.name}
            onMouseEnter={() => setHoveredCard(s.name)}
            onMouseLeave={() => setHoveredCard(null)}
            style={{
              background: hoveredCard===s.name ? s.color : "white",
              borderRadius:"16px", padding:"24px",
              boxShadow: hoveredCard===s.name ? `0 12px 32px ${s.color}50` : "0 2px 8px rgba(0,0,0,0.06)",
              borderLeft:`4px solid ${s.color}`,
              display:"flex", alignItems:"center", gap:"18px",
              transition:"all 0.2s",
              cursor:"default",
              border: hoveredCard===s.name ? "none" : `1px solid #f3f0ff`,
              borderLeft:`4px solid ${s.color}`
            }}>
            <div style={{ fontSize:"40px", background: hoveredCard===s.name ? "rgba(255,255,255,0.2)" : s.color+"15", padding:"14px", borderRadius:"14px", flexShrink:0 }}>
              {s.icon}
            </div>
            <div style={{ flex:1 }}>
              <div style={{ fontWeight:"700", fontSize:"15px", color: hoveredCard===s.name ? "white" : "#1e1b4b", marginBottom:"2px" }}>{s.name}</div>
              <div style={{ fontSize:"12px", color: hoveredCard===s.name ? "rgba(255,255,255,0.8)" : "#9ca3af", marginBottom:"8px" }}>{s.dept}</div>
              <div style={{ fontSize:"26px", fontWeight:"900", color: hoveredCard===s.name ? "white" : s.color, letterSpacing:"1px" }}>{s.number}</div>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:"8px" }}>
              <a href={`tel:${s.number}`}
                style={{ background: hoveredCard===s.name ? "white" : s.color, color: hoveredCard===s.name ? s.color : "white", borderRadius:"10px", padding:"10px 16px", textDecoration:"none", fontSize:"13px", fontWeight:"700", whiteSpace:"nowrap", textAlign:"center", boxShadow: hoveredCard===s.name ? "0 4px 12px rgba(0,0,0,0.15)" : "none" }}>
                📞 Call Now
              </a>
              <div style={{ background: hoveredCard===s.name ? "rgba(255,255,255,0.2)" : "#f0fdf4", color: hoveredCard===s.name ? "white" : "#16a34a", borderRadius:"8px", padding:"4px 10px", fontSize:"10px", fontWeight:"700", textAlign:"center" }}>
                🟢 ACTIVE
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Tips Section */}
      <div style={{ background:"white", borderRadius:"16px", padding:"24px", marginTop:"24px", boxShadow:"0 2px 8px rgba(0,0,0,0.06)", border:"1px solid #f3f0ff" }}>
        <h3 style={{ margin:"0 0 16px 0", fontSize:"15px", fontWeight:"700", color:"#1e1b4b" }}>📋 Emergency Tips</h3>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:"12px" }}>
          {[
            { icon:"🗣️", tip:"Stay calm and speak clearly when reporting an emergency" },
            { icon:"📍", tip:"Always share your exact location or address first" },
            { icon:"📞", tip:"Stay on the line until help arrives or instructed otherwise" },
          ].map(t => (
            <div key={t.tip} style={{ padding:"16px", background:"#fafaf9", borderRadius:"12px", display:"flex", gap:"10px" }}>
              <span style={{ fontSize:"22px" }}>{t.icon}</span>
              <span style={{ fontSize:"13px", color:"#4b5563" }}>{t.tip}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
