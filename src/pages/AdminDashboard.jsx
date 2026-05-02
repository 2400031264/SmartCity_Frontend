import React, { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";

export default function AdminDashboard({ onNavigate }) {
  const { currentUser, publicServices, infrastructure, amenities, issues, feedback, adminUsers } = useApp();
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const pending    = issues.filter(i => i.status === "pending").length;
  const inProgress = issues.filter(i => i.status === "in-progress").length;
  const resolved   = issues.filter(i => i.status === "resolved").length;
  const opServices = publicServices.filter(s => s.status === "operational").length;
  const opRate     = publicServices.length ? Math.round((opServices / publicServices.length) * 100) : 0;
  const onlineUsers = adminUsers.filter(u => u.online).length;
  const totalRecords = publicServices.length + infrastructure.length + amenities.length;
  const resRate    = issues.length ? Math.round((resolved / issues.length) * 100) : 0;

  const condCounts = infrastructure.reduce((acc, i) => {
    acc[i.condition] = (acc[i.condition] || 0) + 1; return acc;
  }, {});
  const condColors = { excellent:"#10b981", good:"#6366f1", fair:"#f59e0b", poor:"#ef4444" };

  const statCards = [
    { label:"Total Records",       val:totalRecords,           sub:`${publicServices.length} services + ${amenities.length} amenities`, icon:"🗂️",  color:"#6366f1", bg:"linear-gradient(135deg,#6366f1,#8b5cf6)" },
    { label:"Services Operational",val:`${opRate}%`,           sub:`${opServices} of ${publicServices.length} running`,                 icon:"✅",  color:"#10b981", bg:"linear-gradient(135deg,#10b981,#34d399)" },
    { label:"Open Issues",         val:pending,                sub:`${inProgress} in progress, ${resolved} resolved`,                  icon:"⚠️",  color:"#f43f5e", bg:"linear-gradient(135deg,#f43f5e,#fb7185)" },
    { label:"Registered Users",    val:adminUsers.length,      sub:`${onlineUsers} online right now`,                                  icon:"👥",  color:"#0ea5e9", bg:"linear-gradient(135deg,#0ea5e9,#38bdf8)" },
    { label:"Infrastructure Assets",val:infrastructure.length, sub:`${condCounts["poor"]||0} need attention`,                           icon:"🔧",  color:"#f59e0b", bg:"linear-gradient(135deg,#f59e0b,#fbbf24)" },
    { label:"Resolution Rate",     val:`${resRate}%`,          sub:`${resolved} issues closed`,                                        icon:"📊",  color:"#8b5cf6", bg:"linear-gradient(135deg,#8b5cf6,#a78bfa)" },
  ];

  const sc = s => s==="pending"?"#f43f5e":s==="in-progress"?"#6366f1":"#10b981";

  return (
    <div style={{ padding:"28px", fontFamily:"'Segoe UI',sans-serif", background:"#f8f7ff", minHeight:"100vh" }}>

      {/* HERO */}
      <div style={{ background:"linear-gradient(135deg,#1e1b4b 0%,#312e81 50%,#4f46e5 100%)", borderRadius:"20px", padding:"36px", color:"white", marginBottom:"28px", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", right:"-60px", top:"-60px", width:"240px", height:"240px", borderRadius:"50%", background:"rgba(255,255,255,0.04)" }} />
        <div style={{ position:"absolute", right:"100px", bottom:"-80px", width:"180px", height:"180px", borderRadius:"50%", background:"rgba(255,255,255,0.06)" }} />
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:"16px" }}>
          <div>
            <div style={{ fontSize:"12px", opacity:0.6, letterSpacing:"2px", textTransform:"uppercase", marginBottom:"8px" }}>🛡️ Admin Control Panel</div>
            <h1 style={{ margin:"0 0 6px 0", fontSize:"30px", fontWeight:"800" }}>Welcome back, {currentUser?.name?.split(" ")[0]}!</h1>
            <p style={{ margin:0, opacity:0.75, fontSize:"14px" }}>Here's the full city operations summary for today.</p>
          </div>
          <div style={{ background:"rgba(255,255,255,0.12)", borderRadius:"16px", padding:"18px 26px", textAlign:"center", backdropFilter:"blur(10px)" }}>
            <div style={{ fontSize:"32px", fontWeight:"800", letterSpacing:"2px" }}>
              {time.toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit",second:"2-digit"})}
            </div>
            <div style={{ fontSize:"12px", opacity:0.7, marginTop:"4px" }}>
              {time.toLocaleDateString("en-IN",{weekday:"short",day:"numeric",month:"short",year:"numeric"})}
            </div>
            <div style={{ marginTop:"8px", display:"flex", alignItems:"center", justifyContent:"center", gap:"6px" }}>
              <span style={{ width:"8px", height:"8px", borderRadius:"50%", background:"#34d399", display:"inline-block", animation:"pulse 2s infinite" }} />
              <span style={{ fontSize:"11px", opacity:0.8 }}>{onlineUsers} users online</span>
            </div>
          </div>
        </div>

        {/* Quick nav pills */}
        <div style={{ display:"flex", gap:"10px", marginTop:"24px", flexWrap:"wrap" }}>
          {[
            { id:"users",          label:"👥 Users" },
            { id:"manage",         label:"📄 City Info" },
            { id:"issues",         label:"⚠️ Issues" },
            { id:"analytics",      label:"📊 Analytics" },
            { id:"services",       label:"🏛 Services" },
            { id:"infrastructure", label:"🔧 Infrastructure" },
          ].map(p => (
            <button key={p.id} onClick={()=>onNavigate&&onNavigate(p.id)}
              style={{ background:"rgba(255,255,255,0.15)", border:"1px solid rgba(255,255,255,0.2)", color:"white", padding:"8px 16px", borderRadius:"20px", fontSize:"12px", fontWeight:"600", cursor:"pointer", backdropFilter:"blur(8px)" }}>
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* STAT CARDS */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"16px", marginBottom:"24px" }}>
        {statCards.map(s => (
          <div key={s.label} style={{ background:"white", borderRadius:"16px", padding:"22px", boxShadow:"0 2px 8px rgba(0,0,0,0.06)", border:"1px solid #f3f0ff", display:"flex", gap:"16px", alignItems:"flex-start" }}>
            <div style={{ background:s.bg, borderRadius:"14px", padding:"14px", fontSize:"24px", flexShrink:0, boxShadow:`0 4px 12px ${s.color}40` }}>
              {s.icon}
            </div>
            <div>
              <div style={{ fontSize:"12px", color:"#9ca3af", fontWeight:"600", marginBottom:"4px", textTransform:"uppercase", letterSpacing:"0.5px" }}>{s.label}</div>
              <div style={{ fontSize:"30px", fontWeight:"800", color:"#1e1b4b", lineHeight:1 }}>{s.val}</div>
              <div style={{ fontSize:"11px", color:"#9ca3af", marginTop:"6px" }}>{s.sub}</div>
            </div>
          </div>
        ))}
      </div>

      {/* BOTTOM 3-COL GRID */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:"20px" }}>

        {/* Recent Issues */}
        <div style={{ background:"white", borderRadius:"16px", padding:"24px", boxShadow:"0 2px 8px rgba(0,0,0,0.06)", border:"1px solid #f3f0ff" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"18px" }}>
            <div>
              <h3 style={{ margin:0, fontSize:"15px", fontWeight:"700", color:"#1e1b4b" }}>⚠️ Recent Issues</h3>
              <p style={{ margin:"2px 0 0 0", fontSize:"12px", color:"#9ca3af" }}>Latest citizen reports</p>
            </div>
            <button onClick={()=>onNavigate&&onNavigate("issues")} style={{ background:"#f5f3ff", color:"#7c3aed", border:"none", borderRadius:"8px", padding:"6px 12px", fontSize:"12px", fontWeight:"600", cursor:"pointer" }}>View All</button>
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:"10px" }}>
            {issues.length===0 && <div style={{ textAlign:"center", color:"#9ca3af", padding:"24px", fontSize:"13px" }}>No issues yet.</div>}
            {issues.slice(0,5).map(issue => (
              <div key={issue.id} style={{ display:"flex", gap:"10px", alignItems:"flex-start", padding:"10px", background:"#fafaf9", borderRadius:"10px" }}>
                <div style={{ width:"8px", height:"8px", borderRadius:"50%", background:sc(issue.status), marginTop:"5px", flexShrink:0 }} />
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontWeight:"600", fontSize:"12px", color:"#1e1b4b", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{issue.title}</div>
                  <div style={{ fontSize:"11px", color:"#9ca3af", marginTop:"2px" }}>{issue.location}</div>
                </div>
                <span style={{ background:sc(issue.status)+"20", color:sc(issue.status), fontSize:"10px", fontWeight:"700", padding:"2px 7px", borderRadius:"10px", whiteSpace:"nowrap" }}>{issue.status}</span>
              </div>
            ))}
          </div>
          {/* Issue distribution bars */}
          <div style={{ marginTop:"16px", padding:"14px", background:"#fafaf9", borderRadius:"12px" }}>
            <div style={{ fontSize:"12px", fontWeight:"600", color:"#374151", marginBottom:"10px" }}>Distribution</div>
            {[
              { label:"Pending",     val:pending,     color:"#f43f5e" },
              { label:"In Progress", val:inProgress,  color:"#6366f1" },
              { label:"Resolved",    val:resolved,    color:"#10b981" },
            ].map(b => (
              <div key={b.label} style={{ display:"flex", alignItems:"center", gap:"8px", marginBottom:"6px" }}>
                <span style={{ fontSize:"11px", color:"#6b7280", width:"70px" }}>{b.label}</span>
                <div style={{ flex:1, background:"#e5e7eb", borderRadius:"4px", height:"6px" }}>
                  <div style={{ background:b.color, width:`${issues.length?b.val/issues.length*100:0}%`, height:"6px", borderRadius:"4px" }} />
                </div>
                <span style={{ fontSize:"11px", fontWeight:"700", color:b.color, width:"20px" }}>{b.val}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Infrastructure Conditions */}
        <div style={{ background:"white", borderRadius:"16px", padding:"24px", boxShadow:"0 2px 8px rgba(0,0,0,0.06)", border:"1px solid #f3f0ff" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"18px" }}>
            <div>
              <h3 style={{ margin:0, fontSize:"15px", fontWeight:"700", color:"#1e1b4b" }}>🔧 Infrastructure</h3>
              <p style={{ margin:"2px 0 0 0", fontSize:"12px", color:"#9ca3af" }}>Asset condition overview</p>
            </div>
            <button onClick={()=>onNavigate&&onNavigate("infrastructure")} style={{ background:"#f5f3ff", color:"#7c3aed", border:"none", borderRadius:"8px", padding:"6px 12px", fontSize:"12px", fontWeight:"600", cursor:"pointer" }}>Manage</button>
          </div>

          {/* Condition breakdown as visual cards */}
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"10px", marginBottom:"16px" }}>
            {["excellent","good","fair","poor"].map(c => (
              <div key={c} style={{ padding:"14px", borderRadius:"12px", background:`${condColors[c]}15`, border:`1px solid ${condColors[c]}30`, textAlign:"center" }}>
                <div style={{ fontSize:"22px", fontWeight:"800", color:condColors[c] }}>{condCounts[c]||0}</div>
                <div style={{ fontSize:"11px", fontWeight:"600", color:condColors[c], textTransform:"capitalize" }}>{c}</div>
              </div>
            ))}
          </div>

          <div style={{ display:"flex", flexDirection:"column", gap:"8px" }}>
            {infrastructure.slice(0,3).map(item => (
              <div key={item.id} style={{ display:"flex", alignItems:"center", gap:"10px", padding:"10px", background:"#fafaf9", borderRadius:"10px" }}>
                <div style={{ width:"10px", height:"10px", borderRadius:"50%", background:condColors[item.condition]||"#9ca3af", flexShrink:0 }} />
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontWeight:"600", fontSize:"12px", color:"#1e1b4b", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{item.name}</div>
                  <div style={{ fontSize:"10px", color:"#9ca3af" }}>{item.type} · {item.location}</div>
                </div>
                <span style={{ background:(condColors[item.condition]||"#9ca3af")+"20", color:condColors[item.condition]||"#9ca3af", fontSize:"10px", fontWeight:"700", padding:"2px 7px", borderRadius:"10px" }}>{item.condition}</span>
              </div>
            ))}
          </div>
        </div>

        {/* City Overview */}
        <div style={{ background:"white", borderRadius:"16px", padding:"24px", boxShadow:"0 2px 8px rgba(0,0,0,0.06)", border:"1px solid #f3f0ff" }}>
          <div style={{ marginBottom:"18px" }}>
            <h3 style={{ margin:0, fontSize:"15px", fontWeight:"700", color:"#1e1b4b" }}>🏙️ City Overview</h3>
            <p style={{ margin:"2px 0 0 0", fontSize:"12px", color:"#9ca3af" }}>Overall health score</p>
          </div>

          {/* Big health score */}
          <div style={{ textAlign:"center", marginBottom:"20px" }}>
            <div style={{ position:"relative", display:"inline-block" }}>
              <svg width="130" height="130" viewBox="0 0 130 130">
                <circle cx="65" cy="65" r="54" fill="none" stroke="#f3f4f6" strokeWidth="14"/>
                <circle cx="65" cy="65" r="54" fill="none" stroke={opRate>=80?"#10b981":opRate>=60?"#f59e0b":"#ef4444"} strokeWidth="14"
                  strokeDasharray={`${opRate*3.39} 339`} strokeDashoffset="85" strokeLinecap="round"/>
              </svg>
              <div style={{ position:"absolute", inset:0, display:"flex", flexDirection:"column", justifyContent:"center", alignItems:"center" }}>
                <span style={{ fontSize:"26px", fontWeight:"800", color:"#1e1b4b" }}>{opRate}%</span>
                <span style={{ fontSize:"10px", color:"#9ca3af" }}>Health Score</span>
              </div>
            </div>
          </div>

          <div style={{ display:"flex", flexDirection:"column", gap:"8px" }}>
            {[
              { label:"Public Services", val:publicServices.length, icon:"🏛", color:"#6366f1" },
              { label:"Amenities",       val:amenities.length,      icon:"📍", color:"#0ea5e9" },
              { label:"Infrastructure",  val:infrastructure.length, icon:"🔧", color:"#f59e0b" },
              { label:"Active Users",    val:onlineUsers,           icon:"👥", color:"#10b981" },
            ].map(r => (
              <div key={r.label} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"8px 12px", background:"#fafaf9", borderRadius:"10px" }}>
                <div style={{ display:"flex", alignItems:"center", gap:"8px" }}>
                  <span>{r.icon}</span>
                  <span style={{ fontSize:"12px", color:"#374151", fontWeight:"500" }}>{r.label}</span>
                </div>
                <span style={{ fontSize:"14px", fontWeight:"800", color:r.color }}>{r.val}</span>
              </div>
            ))}
          </div>

          <button onClick={()=>onNavigate&&onNavigate("analytics")}
            style={{ width:"100%", marginTop:"16px", padding:"10px", background:"linear-gradient(135deg,#4f46e5,#7c3aed)", color:"white", border:"none", borderRadius:"10px", fontWeight:"600", fontSize:"13px", cursor:"pointer" }}>
            📊 Full Analytics →
          </button>
        </div>
      </div>
    </div>
  );
}
