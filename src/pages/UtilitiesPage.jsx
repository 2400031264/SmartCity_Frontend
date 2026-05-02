import React from "react";

const utils = [
  { name:"Water Supply",     provider:"HMWS&SB",       status:"operational", coverage:92, icon:"💧", color:"#0ea5e9", helpline:"155313" },
  { name:"Electricity",      provider:"TSSPDCL",       status:"operational", coverage:98, icon:"⚡", color:"#f59e0b", helpline:"1912"   },
  { name:"Internet (Fiber)", provider:"Smart City ISP",status:"operational", coverage:78, icon:"🌐", color:"#6366f1", helpline:"1800"   },
  { name:"Gas Supply (PNG)", provider:"Adani Gas",     status:"operational", coverage:55, icon:"🔥", color:"#f97316", helpline:"1906"   },
  { name:"Waste Management", provider:"GHMC",          status:"operational", coverage:88, icon:"♻️", color:"#10b981", helpline:"155304" },
  { name:"Sewerage System",  provider:"HMWS&SB",       status:"maintenance", coverage:82, icon:"🔩", color:"#6b7280", helpline:"155313" },
];

export default function UtilitiesPage() {
  const operational = utils.filter(u=>u.status==="operational").length;
  const avgCoverage = Math.round(utils.reduce((a,b)=>a+b.coverage,0)/utils.length);

  return (
    <div style={{ padding:"28px", fontFamily:"'Segoe UI',sans-serif", background:"#f8f7ff", minHeight:"100vh" }}>

      {/* Header */}
      <div style={{ background:"linear-gradient(135deg,#78350f,#f59e0b,#fbbf24)", borderRadius:"20px", padding:"32px", color:"white", marginBottom:"24px", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", right:"-40px", top:"-40px", width:"180px", height:"180px", borderRadius:"50%", background:"rgba(255,255,255,0.06)" }} />
        <div style={{ fontSize:"12px", opacity:0.6, letterSpacing:"2px", textTransform:"uppercase", marginBottom:"8px" }}>City Infrastructure</div>
        <h1 style={{ margin:"0 0 6px 0", fontSize:"28px", fontWeight:"800" }}>💡 Utilities Dashboard</h1>
        <p style={{ margin:0, opacity:0.8, fontSize:"14px" }}>Live status and coverage for all city utility services</p>
        <div style={{ display:"flex", gap:"28px", marginTop:"20px" }}>
          <div><div style={{ fontSize:"32px", fontWeight:"800" }}>{operational}/{utils.length}</div><div style={{ fontSize:"11px", opacity:0.7 }}>Services Online</div></div>
          <div><div style={{ fontSize:"32px", fontWeight:"800" }}>{avgCoverage}%</div><div style={{ fontSize:"11px", opacity:0.7 }}>Avg Coverage</div></div>
        </div>
      </div>

      {/* Overview Stat Row */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"14px", marginBottom:"24px" }}>
        {[
          { label:"Operational Services", val:operational,   color:"#10b981", icon:"✅" },
          { label:"Under Maintenance",    val:utils.length-operational, color:"#f59e0b", icon:"🔧" },
          { label:"Avg Coverage",         val:`${avgCoverage}%`,         color:"#6366f1", icon:"📡" },
        ].map(s=>(
          <div key={s.label} style={{ background:"white", borderRadius:"14px", padding:"20px", boxShadow:"0 2px 8px rgba(0,0,0,0.06)", border:"1px solid #f3f0ff", display:"flex", gap:"14px", alignItems:"center" }}>
            <div style={{ fontSize:"28px" }}>{s.icon}</div>
            <div>
              <div style={{ fontSize:"28px", fontWeight:"800", color:s.color, lineHeight:1 }}>{s.val}</div>
              <div style={{ fontSize:"12px", color:"#9ca3af", marginTop:"4px" }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Grid */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"16px" }}>
        {utils.map(u => (
          <div key={u.name} style={{ background:"white", borderRadius:"16px", padding:"24px", boxShadow:"0 2px 8px rgba(0,0,0,0.06)", border:"1px solid #f3f0ff" }}>
            <div style={{ display:"flex", alignItems:"flex-start", gap:"16px", marginBottom:"16px" }}>
              <div style={{ fontSize:"38px", background:u.color+"15", padding:"14px", borderRadius:"14px", flexShrink:0 }}>{u.icon}</div>
              <div style={{ flex:1 }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
                  <div>
                    <div style={{ fontWeight:"700", fontSize:"16px", color:"#1e1b4b" }}>{u.name}</div>
                    <div style={{ fontSize:"12px", color:"#9ca3af", marginTop:"2px" }}>{u.provider}</div>
                  </div>
                  <span style={{ background:u.status==="operational"?"#f0fdf4":"#fff7ed", color:u.status==="operational"?"#16a34a":"#f97316", fontSize:"11px", fontWeight:"700", padding:"4px 10px", borderRadius:"20px" }}>
                    {u.status==="operational"?"🟢 Operational":"🟡 Maintenance"}
                  </span>
                </div>
              </div>
            </div>
            {/* Coverage bar */}
            <div style={{ marginBottom:"12px" }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"6px" }}>
                <span style={{ fontSize:"12px", color:"#6b7280", fontWeight:"500" }}>Area Coverage</span>
                <span style={{ fontSize:"13px", fontWeight:"800", color:u.color }}>{u.coverage}%</span>
              </div>
              <div style={{ background:"#f3f4f6", borderRadius:"8px", height:"10px" }}>
                <div style={{ background:u.color, borderRadius:"8px", height:"10px", width:`${u.coverage}%`, boxShadow:`0 2px 6px ${u.color}60` }} />
              </div>
            </div>
            {/* Helpline */}
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"10px 14px", background:"#fafaf9", borderRadius:"10px" }}>
              <span style={{ fontSize:"12px", color:"#6b7280" }}>📞 Emergency Helpline</span>
              <a href={`tel:${u.helpline}`} style={{ fontSize:"14px", fontWeight:"800", color:u.color, textDecoration:"none" }}>{u.helpline}</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
