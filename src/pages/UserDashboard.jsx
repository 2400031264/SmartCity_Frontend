import React, { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";

export default function UserDashboard({ onNavigate }) {
  const { currentUser, publicServices, amenities, infrastructure, issues } = useApp();
  const [time, setTime] = useState(new Date());
  const [activeCard, setActiveCard] = useState(null);

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const pending   = issues.filter(i => i.status === "pending").length;
  const inProgress= issues.filter(i => i.status === "in-progress").length;
  const resolved  = issues.filter(i => i.status === "resolved").length;
  const avgRating = amenities.length
    ? (amenities.reduce((a,b) => a + (b.rating||0), 0) / amenities.length).toFixed(1) : "0.0";
  const opServices = publicServices.filter(s => s.status === "operational").length;
  const opRate = publicServices.length ? Math.round((opServices/publicServices.length)*100) : 0;

  const greeting = () => {
    const h = time.getHours();
    if (h < 12) return "Good Morning";
    if (h < 17) return "Good Afternoon";
    return "Good Evening";
  };

  const quickActions = [
    { id:"search",    icon:"🔍", label:"Search City",     desc:"Browse services & info",  color:"#6366f1", bg:"linear-gradient(135deg,#6366f1,#8b5cf6)" },
    { id:"report",    icon:"📝", label:"Report Issue",     desc:"Flag a city problem",     color:"#f43f5e", bg:"linear-gradient(135deg,#f43f5e,#fb7185)" },
    { id:"amenities", icon:"📍", label:"Amenities",        desc:"Explore facilities",      color:"#0ea5e9", bg:"linear-gradient(135deg,#0ea5e9,#38bdf8)" },
    { id:"transport", icon:"🚌", label:"Transport",         desc:"Bus & metro info",        color:"#10b981", bg:"linear-gradient(135deg,#10b981,#34d399)" },
    { id:"emergency", icon:"🚨", label:"Emergency",         desc:"24/7 helplines",          color:"#ef4444", bg:"linear-gradient(135deg,#ef4444,#f87171)" },
    { id:"environment",icon:"🌿",label:"Environment",      desc:"Air & green spaces",      color:"#84cc16", bg:"linear-gradient(135deg,#84cc16,#a3e635)" },
    { id:"utilities", icon:"⚡", label:"Utilities",         desc:"Power, water & gas",      color:"#f59e0b", bg:"linear-gradient(135deg,#f59e0b,#fbbf24)" },
  ];

  const cityStats = [
    { label:"Public Services",  val:publicServices.length, icon:"🏛", color:"#6366f1", sub:`${opRate}% operational` },
    { label:"City Amenities",   val:amenities.length,      icon:"📍", color:"#0ea5e9", sub:`Avg ${avgRating}★ rating` },
    { label:"Infrastructure",   val:infrastructure.length, icon:"🔧", color:"#10b981", sub:"Assets monitored" },
    { label:"Issues Resolved",  val:resolved,              icon:"✅", color:"#f59e0b", sub:`${pending} still pending` },
  ];

  const issueStatusData = [
    { label:"Pending",    val:pending,    color:"#f43f5e", pct: issues.length ? Math.round(pending/issues.length*100) : 0 },
    { label:"In Progress",val:inProgress, color:"#6366f1", pct: issues.length ? Math.round(inProgress/issues.length*100) : 0 },
    { label:"Resolved",   val:resolved,   color:"#10b981", pct: issues.length ? Math.round(resolved/issues.length*100) : 0 },
  ];

  return (
    <div style={{ padding:"28px", fontFamily:"'Segoe UI',sans-serif", background:"#f8f7ff", minHeight:"100vh" }}>

      {/* ── HERO HEADER ── */}
      <div style={{ background:"linear-gradient(135deg,#4f46e5 0%,#7c3aed 50%,#9333ea 100%)", borderRadius:"20px", padding:"36px", color:"white", marginBottom:"28px", position:"relative", overflow:"hidden" }}>
        {/* decorative circles */}
        <div style={{ position:"absolute", right:"-40px", top:"-40px", width:"200px", height:"200px", borderRadius:"50%", background:"rgba(255,255,255,0.05)" }} />
        <div style={{ position:"absolute", right:"80px", bottom:"-60px", width:"150px", height:"150px", borderRadius:"50%", background:"rgba(255,255,255,0.07)" }} />
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:"20px" }}>
          <div>
            <div style={{ fontSize:"13px", opacity:0.75, marginBottom:"6px", letterSpacing:"1px", textTransform:"uppercase" }}>🏙️ Smart City Portal</div>
            <h1 style={{ margin:"0 0 8px 0", fontSize:"32px", fontWeight:"800" }}>{greeting()}, {currentUser?.name?.split(" ")[0]}! 👋</h1>
            <p style={{ margin:0, opacity:0.85, fontSize:"15px" }}>Here's your city at a glance — stay informed and engaged.</p>
          </div>
          {/* Live clock */}
          <div style={{ background:"rgba(255,255,255,0.15)", borderRadius:"16px", padding:"20px 28px", textAlign:"center", backdropFilter:"blur(10px)" }}>
            <div style={{ fontSize:"36px", fontWeight:"800", letterSpacing:"2px", fontVariantNumeric:"tabular-nums" }}>
              {time.toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit",second:"2-digit"})}
            </div>
            <div style={{ fontSize:"13px", opacity:0.8, marginTop:"4px" }}>
              {time.toLocaleDateString("en-IN",{weekday:"long",day:"numeric",month:"long",year:"numeric"})}
            </div>
          </div>
        </div>

        {/* Mini stat strip inside hero */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:"12px", marginTop:"28px" }}>
          {cityStats.map(s => (
            <div key={s.label} style={{ background:"rgba(255,255,255,0.15)", borderRadius:"12px", padding:"14px 16px", backdropFilter:"blur(8px)" }}>
              <div style={{ fontSize:"22px", marginBottom:"6px" }}>{s.icon}</div>
              <div style={{ fontSize:"28px", fontWeight:"800" }}>{s.val}</div>
              <div style={{ fontSize:"12px", opacity:0.85, fontWeight:"600" }}>{s.label}</div>
              <div style={{ fontSize:"11px", opacity:0.65, marginTop:"2px" }}>{s.sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── QUICK ACTION TILES ── */}
      <div style={{ marginBottom:"28px" }}>
        <h2 style={{ fontSize:"18px", fontWeight:"700", margin:"0 0 16px 0", color:"#1e1b4b" }}>⚡ Quick Actions</h2>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", gap:"12px" }}>
          {quickActions.map(a => (
            <div key={a.id}
              onMouseEnter={() => setActiveCard(a.id)}
              onMouseLeave={() => setActiveCard(null)}
              onClick={() => onNavigate(a.id)}
              style={{ background: activeCard===a.id ? a.bg : "white", borderRadius:"16px", padding:"20px 12px", textAlign:"center", cursor:"pointer", boxShadow: activeCard===a.id ? `0 8px 24px ${a.color}40` : "0 2px 8px rgba(0,0,0,0.06)", transition:"all 0.2s", transform: activeCard===a.id ? "translateY(-4px)" : "none", border: activeCard===a.id ? "none" : "1px solid #f3f0ff" }}>
              <div style={{ fontSize:"28px", marginBottom:"8px" }}>{a.icon}</div>
              <div style={{ fontSize:"12px", fontWeight:"700", color: activeCard===a.id ? "white" : "#1e1b4b", marginBottom:"4px" }}>{a.label}</div>
              <div style={{ fontSize:"10px", color: activeCard===a.id ? "rgba(255,255,255,0.8)" : "#9ca3af" }}>{a.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── BOTTOM GRID ── */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:"20px" }}>

        {/* Issue Tracker */}
        <div style={{ background:"white", borderRadius:"16px", padding:"24px", boxShadow:"0 2px 8px rgba(0,0,0,0.06)", border:"1px solid #f3f0ff" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"20px" }}>
            <div>
              <h3 style={{ margin:0, fontSize:"15px", fontWeight:"700", color:"#1e1b4b" }}>⚠️ Issue Tracker</h3>
              <p style={{ margin:"2px 0 0 0", fontSize:"12px", color:"#9ca3af" }}>{issues.length} total reports</p>
            </div>
            <button onClick={()=>onNavigate("report")} style={{ background:"#f5f3ff", color:"#7c3aed", border:"none", borderRadius:"8px", padding:"6px 12px", fontSize:"12px", fontWeight:"600", cursor:"pointer" }}>+ Report</button>
          </div>
          {issueStatusData.map(s => (
            <div key={s.label} style={{ marginBottom:"14px" }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"6px" }}>
                <span style={{ fontSize:"13px", fontWeight:"600", color:"#374151" }}>{s.label}</span>
                <span style={{ fontSize:"13px", fontWeight:"700", color:s.color }}>{s.val} <span style={{fontSize:"11px",color:"#9ca3af"}}>({s.pct}%)</span></span>
              </div>
              <div style={{ background:"#f3f4f6", borderRadius:"6px", height:"10px" }}>
                <div style={{ background:s.color, borderRadius:"6px", height:"10px", width:`${s.pct}%`, transition:"width 0.6s ease" }} />
              </div>
            </div>
          ))}
          <div style={{ marginTop:"16px", padding:"12px", background:"#fafaf9", borderRadius:"10px", textAlign:"center" }}>
            <span style={{ fontSize:"28px", fontWeight:"800", color:"#6366f1" }}>{issues.length ? Math.round(resolved/issues.length*100) : 0}%</span>
            <div style={{ fontSize:"11px", color:"#9ca3af", marginTop:"2px" }}>Resolution Rate</div>
          </div>
        </div>

        {/* Services Health */}
        <div style={{ background:"white", borderRadius:"16px", padding:"24px", boxShadow:"0 2px 8px rgba(0,0,0,0.06)", border:"1px solid #f3f0ff" }}>
          <div style={{ marginBottom:"20px" }}>
            <h3 style={{ margin:0, fontSize:"15px", fontWeight:"700", color:"#1e1b4b" }}>🏛 Services Health</h3>
            <p style={{ margin:"2px 0 0 0", fontSize:"12px", color:"#9ca3af" }}>Live operational status</p>
          </div>
          {/* Donut-style display */}
          <div style={{ display:"flex", justifyContent:"center", marginBottom:"20px" }}>
            <div style={{ position:"relative", width:"100px", height:"100px" }}>
              <svg width="100" height="100" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="38" fill="none" stroke="#f3f4f6" strokeWidth="12" />
                <circle cx="50" cy="50" r="38" fill="none" stroke="#6366f1" strokeWidth="12"
                  strokeDasharray={`${opRate * 2.39} 239`} strokeDashoffset="60" strokeLinecap="round" />
              </svg>
              <div style={{ position:"absolute", inset:0, display:"flex", flexDirection:"column", justifyContent:"center", alignItems:"center" }}>
                <span style={{ fontSize:"18px", fontWeight:"800", color:"#1e1b4b" }}>{opRate}%</span>
                <span style={{ fontSize:"9px", color:"#9ca3af" }}>Operational</span>
              </div>
            </div>
          </div>
          <div style={{ display:"flex", justifyContent:"space-around", textAlign:"center" }}>
            <div><div style={{ fontSize:"22px", fontWeight:"800", color:"#6366f1" }}>{opServices}</div><div style={{ fontSize:"11px", color:"#9ca3af" }}>Online</div></div>
            <div style={{ width:"1px", background:"#f3f4f6" }} />
            <div><div style={{ fontSize:"22px", fontWeight:"800", color:"#f43f5e" }}>{publicServices.length - opServices}</div><div style={{ fontSize:"11px", color:"#9ca3af" }}>Offline</div></div>
            <div style={{ width:"1px", background:"#f3f4f6" }} />
            <div><div style={{ fontSize:"22px", fontWeight:"800", color:"#10b981" }}>{amenities.length}</div><div style={{ fontSize:"11px", color:"#9ca3af" }}>Amenities</div></div>
          </div>
          <button onClick={()=>onNavigate("search")} style={{ width:"100%", marginTop:"20px", padding:"10px", background:"linear-gradient(135deg,#6366f1,#8b5cf6)", color:"white", border:"none", borderRadius:"10px", fontWeight:"600", fontSize:"13px", cursor:"pointer" }}>
            View All Services →
          </button>
        </div>

        {/* Recent Issues Feed */}
        <div style={{ background:"white", borderRadius:"16px", padding:"24px", boxShadow:"0 2px 8px rgba(0,0,0,0.06)", border:"1px solid #f3f0ff" }}>
          <div style={{ marginBottom:"16px" }}>
            <h3 style={{ margin:0, fontSize:"15px", fontWeight:"700", color:"#1e1b4b" }}>📋 Recent Issues</h3>
            <p style={{ margin:"2px 0 0 0", fontSize:"12px", color:"#9ca3af" }}>Community reports</p>
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:"10px" }}>
            {issues.length === 0 && <div style={{ textAlign:"center", color:"#9ca3af", padding:"24px", fontSize:"13px" }}>No issues reported yet.</div>}
            {issues.slice(0,4).map(issue => {
              const sc = issue.status==="pending"?"#f43f5e":issue.status==="in-progress"?"#6366f1":"#10b981";
              return (
                <div key={issue.id} style={{ display:"flex", gap:"10px", alignItems:"flex-start", padding:"10px", background:"#fafaf9", borderRadius:"10px" }}>
                  <div style={{ width:"8px", height:"8px", borderRadius:"50%", background:sc, marginTop:"5px", flexShrink:0 }} />
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontWeight:"600", fontSize:"12px", color:"#1e1b4b", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{issue.title}</div>
                    <div style={{ fontSize:"11px", color:"#9ca3af", marginTop:"2px" }}>{issue.location}</div>
                  </div>
                  <span style={{ background:sc+"20", color:sc, fontSize:"10px", fontWeight:"700", padding:"2px 7px", borderRadius:"10px", whiteSpace:"nowrap" }}>{issue.status}</span>
                </div>
              );
            })}
          </div>
          {issues.length > 4 && (
            <button onClick={()=>onNavigate("report")} style={{ width:"100%", marginTop:"14px", padding:"8px", background:"#f5f3ff", color:"#7c3aed", border:"none", borderRadius:"8px", fontWeight:"600", fontSize:"12px", cursor:"pointer" }}>
              View All {issues.length} Issues →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
