import React from "react";
import { useApp } from "../context/AppContext";

const Bar = ({ label, val, max, color }) => {
  const pct = max ? Math.round((val / max) * 100) : 0;
  return (
    <div style={{ marginBottom:"16px" }}>
      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"6px" }}>
        <span style={{ fontSize:"13px", color:"#374151", fontWeight:"500" }}>{label}</span>
        <span style={{ fontSize:"13px", fontWeight:"700", color }}>{val} <span style={{ color:"#9ca3af", fontWeight:"400" }}>({pct}%)</span></span>
      </div>
      <div style={{ background:"#f3f4f6", borderRadius:"8px", height:"12px" }}>
        <div style={{ background:color, borderRadius:"8px", height:"12px", width:`${pct}%`, transition:"width 0.6s ease", boxShadow:`0 2px 6px ${color}60` }} />
      </div>
    </div>
  );
};

export default function AnalyticsPage() {
  const { publicServices, infrastructure, amenities, issues, adminUsers } = useApp();

  const resolved   = issues.filter(i => i.status==="resolved").length;
  const pending    = issues.filter(i => i.status==="pending").length;
  const inProgress = issues.filter(i => i.status==="in-progress").length;
  const opServices = publicServices.filter(s => s.status==="operational").length;
  const totalItems = publicServices.length + infrastructure.length + amenities.length;
  const resRate    = issues.length ? Math.round((resolved/issues.length)*100) : 0;
  const opRate     = publicServices.length ? Math.round((opServices/publicServices.length)*100) : 0;
  const onlineUsers = adminUsers.filter(u=>u.online).length;

  const condCounts = infrastructure.reduce((acc,i)=>{ acc[i.condition]=(acc[i.condition]||0)+1; return acc;},{});
  const condColors = { excellent:"#10b981", good:"#6366f1", fair:"#f59e0b", poor:"#ef4444" };

  const kpis = [
    { label:"Total City Records",   val:totalItems,          color:"#6366f1", icon:"🗂️",  sub:"All entries in database" },
    { label:"Resolution Rate",      val:`${resRate}%`,       color:"#10b981", icon:"✅",  sub:"Issues closed successfully" },
    { label:"Registered Users",     val:adminUsers.length,   color:"#0ea5e9", icon:"👥",  sub:`${onlineUsers} currently online` },
    { label:"Services Uptime",      val:`${opRate}%`,        color:"#f59e0b", icon:"🏛",  sub:`${opServices} of ${publicServices.length} running` },
  ];

  return (
    <div style={{ padding:"28px", fontFamily:"'Segoe UI',sans-serif", background:"#f8f7ff", minHeight:"100vh" }}>
      {/* Header */}
      <div style={{ background:"linear-gradient(135deg,#1e1b4b,#4f46e5)", borderRadius:"20px", padding:"32px", color:"white", marginBottom:"28px", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", right:"-40px", top:"-40px", width:"180px", height:"180px", borderRadius:"50%", background:"rgba(255,255,255,0.05)" }} />
        <div style={{ fontSize:"12px", opacity:0.6, letterSpacing:"2px", textTransform:"uppercase", marginBottom:"8px" }}>📊 Analytics Center</div>
        <h1 style={{ margin:"0 0 6px 0", fontSize:"28px", fontWeight:"800" }}>City Performance Dashboard</h1>
        <p style={{ margin:0, opacity:0.75 }}>Real-time metrics and operational insights for Smart City management</p>
      </div>

      {/* KPI Cards */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:"16px", marginBottom:"24px" }}>
        {kpis.map(k => (
          <div key={k.label} style={{ background:"white", borderRadius:"16px", padding:"24px", boxShadow:"0 2px 8px rgba(0,0,0,0.06)", border:"1px solid #f3f0ff", textAlign:"center" }}>
            <div style={{ fontSize:"32px", marginBottom:"10px" }}>{k.icon}</div>
            <div style={{ fontSize:"36px", fontWeight:"800", color:k.color, lineHeight:1 }}>{k.val}</div>
            <div style={{ fontSize:"12px", fontWeight:"700", color:"#374151", margin:"8px 0 4px 0" }}>{k.label}</div>
            <div style={{ fontSize:"11px", color:"#9ca3af" }}>{k.sub}</div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:"20px", marginBottom:"24px" }}>

        {/* Issue Breakdown */}
        <div style={{ background:"white", borderRadius:"16px", padding:"24px", boxShadow:"0 2px 8px rgba(0,0,0,0.06)", border:"1px solid #f3f0ff" }}>
          <h3 style={{ margin:"0 0 20px 0", fontSize:"15px", fontWeight:"700", color:"#1e1b4b" }}>⚠️ Issue Breakdown</h3>
          <Bar label="Pending"     val={pending}    max={issues.length||1} color="#f43f5e" />
          <Bar label="In Progress" val={inProgress} max={issues.length||1} color="#6366f1" />
          <Bar label="Resolved"    val={resolved}   max={issues.length||1} color="#10b981" />
          <div style={{ marginTop:"20px", padding:"16px", background:"#fafaf9", borderRadius:"12px", textAlign:"center" }}>
            <div style={{ fontSize:"32px", fontWeight:"800", color:"#10b981" }}>{resRate}%</div>
            <div style={{ fontSize:"12px", color:"#9ca3af", marginTop:"4px" }}>Overall Resolution Rate</div>
          </div>
        </div>

        {/* Services & Infrastructure */}
        <div style={{ background:"white", borderRadius:"16px", padding:"24px", boxShadow:"0 2px 8px rgba(0,0,0,0.06)", border:"1px solid #f3f0ff" }}>
          <h3 style={{ margin:"0 0 20px 0", fontSize:"15px", fontWeight:"700", color:"#1e1b4b" }}>🏛 Services & Infrastructure</h3>
          <Bar label="Operational Services" val={opServices}          max={publicServices.length||1} color="#6366f1" />
          <Bar label="Infrastructure Assets" val={infrastructure.length} max={totalItems||1}           color="#f59e0b" />
          <Bar label="City Amenities"        val={amenities.length}     max={totalItems||1}           color="#0ea5e9" />
          <div style={{ marginTop:"20px", display:"grid", gridTemplateColumns:"1fr 1fr", gap:"8px" }}>
            <div style={{ padding:"12px", background:"#f5f3ff", borderRadius:"10px", textAlign:"center" }}>
              <div style={{ fontSize:"20px", fontWeight:"800", color:"#6366f1" }}>{opRate}%</div>
              <div style={{ fontSize:"10px", color:"#9ca3af" }}>Uptime</div>
            </div>
            <div style={{ padding:"12px", background:"#f0fdf4", borderRadius:"10px", textAlign:"center" }}>
              <div style={{ fontSize:"20px", fontWeight:"800", color:"#10b981" }}>{amenities.length}</div>
              <div style={{ fontSize:"10px", color:"#9ca3af" }}>Amenities</div>
            </div>
          </div>
        </div>

        {/* Infrastructure Conditions */}
        <div style={{ background:"white", borderRadius:"16px", padding:"24px", boxShadow:"0 2px 8px rgba(0,0,0,0.06)", border:"1px solid #f3f0ff" }}>
          <h3 style={{ margin:"0 0 20px 0", fontSize:"15px", fontWeight:"700", color:"#1e1b4b" }}>🔧 Infrastructure Conditions</h3>
          {["excellent","good","fair","poor"].map(c => (
            <div key={c} style={{ marginBottom:"12px" }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"5px" }}>
                <span style={{ fontSize:"12px", fontWeight:"600", color:condColors[c], textTransform:"capitalize" }}>● {c}</span>
                <span style={{ fontSize:"12px", fontWeight:"700", color:condColors[c] }}>{condCounts[c]||0}</span>
              </div>
              <div style={{ background:"#f3f4f6", borderRadius:"8px", height:"8px" }}>
                <div style={{ background:condColors[c], borderRadius:"8px", height:"8px", width:`${infrastructure.length?((condCounts[c]||0)/infrastructure.length)*100:0}%` }} />
              </div>
            </div>
          ))}
          <div style={{ marginTop:"16px", padding:"14px", background:"#fafaf9", borderRadius:"12px" }}>
            <div style={{ fontSize:"11px", color:"#9ca3af", marginBottom:"4px" }}>Total Monitored</div>
            <div style={{ fontSize:"28px", fontWeight:"800", color:"#f59e0b" }}>{infrastructure.length}</div>
          </div>
        </div>
      </div>

      {/* User Analytics */}
      <div style={{ background:"white", borderRadius:"16px", padding:"24px", boxShadow:"0 2px 8px rgba(0,0,0,0.06)", border:"1px solid #f3f0ff" }}>
        <h3 style={{ margin:"0 0 20px 0", fontSize:"15px", fontWeight:"700", color:"#1e1b4b" }}>👥 User Analytics</h3>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:"16px" }}>
          {[
            { label:"Total Users",    val:adminUsers.length,  color:"#6366f1", icon:"👤" },
            { label:"Online Now",     val:onlineUsers,        color:"#10b981", icon:"🟢" },
            { label:"Offline",        val:adminUsers.length-onlineUsers, color:"#9ca3af", icon:"⚫" },
            { label:"Issues/User",    val:adminUsers.length ? (issues.length/adminUsers.length).toFixed(1) : "0", color:"#f59e0b", icon:"📋" },
          ].map(u => (
            <div key={u.label} style={{ padding:"20px", background:"#fafaf9", borderRadius:"14px", textAlign:"center" }}>
              <div style={{ fontSize:"28px", marginBottom:"8px" }}>{u.icon}</div>
              <div style={{ fontSize:"28px", fontWeight:"800", color:u.color }}>{u.val}</div>
              <div style={{ fontSize:"12px", color:"#9ca3af", marginTop:"6px" }}>{u.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
