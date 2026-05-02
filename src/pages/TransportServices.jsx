import React, { useState } from "react";

const routes = [
  { id:1, route:"Route 1A",      from:"City Center",   to:"Airport",        frequency:"Every 15 min", status:"operational", type:"Bus",   fare:"₹25", stops:12 },
  { id:2, route:"Metro Line 2",  from:"North Station", to:"South Terminal",  frequency:"Every 8 min",  status:"operational", type:"Metro", fare:"₹40", stops:18 },
  { id:3, route:"Route 5B",      from:"Old City",      to:"IT Hub",          frequency:"Every 30 min", status:"delayed",     type:"Bus",   fare:"₹20", stops:8  },
  { id:4, route:"Route 7C",      from:"Market",        to:"University",      frequency:"Every 20 min", status:"operational", type:"Bus",   fare:"₹15", stops:10 },
  { id:5, route:"Metro Line 3",  from:"East Gate",     to:"West Park",       frequency:"Every 10 min", status:"maintenance", type:"Metro", fare:"₹35", stops:14 },
  { id:6, route:"Route 12",      from:"Railway Stn",   to:"Bus Depot",       frequency:"Every 12 min", status:"operational", type:"Bus",   fare:"₹18", stops:7  },
];

const sc = s => s==="operational"?"#10b981":s==="delayed"?"#f59e0b":"#ef4444";
const sb = s => s==="operational"?"#f0fdf4":s==="delayed"?"#fffbeb":"#fef2f2";
const typeIcon = t => t==="Metro"?"🚇":"🚌";
const typeColor = t => t==="Metro"?"#6366f1":"#0ea5e9";

export default function TransportServices() {
  const [filter, setFilter] = useState("all");

  const filtered = filter==="all" ? routes : routes.filter(r =>
    r.type.toLowerCase()===filter || r.status===filter
  );

  const opCount  = routes.filter(r=>r.status==="operational").length;
  const delCount = routes.filter(r=>r.status==="delayed").length;
  const mntCount = routes.filter(r=>r.status==="maintenance").length;

  return (
    <div style={{ padding:"28px", fontFamily:"'Segoe UI',sans-serif", background:"#f8f7ff", minHeight:"100vh" }}>

      {/* Header */}
      <div style={{ background:"linear-gradient(135deg,#1e1b4b,#6366f1,#0ea5e9)", borderRadius:"20px", padding:"32px", color:"white", marginBottom:"24px", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", right:"-40px", top:"-40px", width:"200px", height:"200px", borderRadius:"50%", background:"rgba(255,255,255,0.05)" }} />
        <div style={{ fontSize:"12px", opacity:0.6, letterSpacing:"2px", textTransform:"uppercase", marginBottom:"8px" }}>Public Transit</div>
        <h1 style={{ margin:"0 0 6px 0", fontSize:"28px", fontWeight:"800" }}>🚌 Transport Services</h1>
        <p style={{ margin:0, opacity:0.8, fontSize:"14px" }}>Real-time city transport routes, schedules and status</p>
        <div style={{ display:"flex", gap:"28px", marginTop:"20px" }}>
          <div><div style={{ fontSize:"32px", fontWeight:"800" }}>{routes.length}</div><div style={{ fontSize:"11px", opacity:0.7 }}>Total Routes</div></div>
          <div><div style={{ fontSize:"32px", fontWeight:"800" }}>{opCount}</div><div style={{ fontSize:"11px", opacity:0.7 }}>Operational</div></div>
          <div><div style={{ fontSize:"32px", fontWeight:"800" }}>{delCount}</div><div style={{ fontSize:"11px", opacity:0.7 }}>Delayed</div></div>
        </div>
      </div>

      {/* Stat Cards */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:"14px", marginBottom:"24px" }}>
        {[
          { label:"Total Routes",  val:routes.length, color:"#6366f1", icon:"🗺️" },
          { label:"Operational",   val:opCount,       color:"#10b981", icon:"✅" },
          { label:"Delayed",       val:delCount,      color:"#f59e0b", icon:"⏳" },
          { label:"Maintenance",   val:mntCount,      color:"#ef4444", icon:"🔧" },
        ].map(s=>(
          <div key={s.label} style={{ background:"white", borderRadius:"14px", padding:"18px", boxShadow:"0 2px 8px rgba(0,0,0,0.06)", border:`3px solid ${s.color}20` }}>
            <div style={{ fontSize:"22px", marginBottom:"6px" }}>{s.icon}</div>
            <div style={{ fontSize:"28px", fontWeight:"800", color:s.color }}>{s.val}</div>
            <div style={{ fontSize:"12px", color:"#9ca3af" }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filter Tabs */}
      <div style={{ display:"flex", gap:"8px", marginBottom:"20px", flexWrap:"wrap" }}>
        {["all","bus","metro","operational","delayed","maintenance"].map(f=>(
          <button key={f} onClick={()=>setFilter(f)}
            style={{ padding:"9px 18px", borderRadius:"20px", border:"none", cursor:"pointer", fontSize:"13px", fontWeight:"600", background:filter===f?"linear-gradient(135deg,#6366f1,#0ea5e9)":"white", color:filter===f?"white":"#374151", boxShadow:filter===f?"0 4px 12px rgba(99,102,241,0.3)":"0 1px 4px rgba(0,0,0,0.06)", transition:"all 0.2s" }}>
            {f.charAt(0).toUpperCase()+f.slice(1)}
          </button>
        ))}
      </div>

      {/* Routes Grid */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"16px" }}>
        {filtered.map(r=>(
          <div key={r.id} style={{ background:"white", borderRadius:"16px", padding:"22px", boxShadow:"0 2px 8px rgba(0,0,0,0.06)", border:"1px solid #f3f0ff", borderLeft:`4px solid ${typeColor(r.type)}` }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:"14px" }}>
              <div style={{ display:"flex", gap:"10px", alignItems:"center" }}>
                <div style={{ fontSize:"28px", background:typeColor(r.type)+"15", padding:"10px", borderRadius:"10px" }}>{typeIcon(r.type)}</div>
                <div>
                  <div style={{ fontWeight:"800", fontSize:"16px", color:"#1e1b4b" }}>{r.route}</div>
                  <div style={{ fontSize:"11px", fontWeight:"700", color:typeColor(r.type) }}>{r.type}</div>
                </div>
              </div>
              <span style={{ background:sb(r.status), color:sc(r.status), fontSize:"11px", fontWeight:"700", padding:"5px 12px", borderRadius:"20px" }}>
                {r.status==="operational"?"🟢":r.status==="delayed"?"🟡":"🔴"} {r.status}
              </span>
            </div>

            {/* Route path */}
            <div style={{ display:"flex", alignItems:"center", gap:"8px", background:"#fafaf9", borderRadius:"10px", padding:"12px 14px", marginBottom:"12px" }}>
              <div style={{ fontSize:"13px", fontWeight:"600", color:"#1e1b4b" }}>{r.from}</div>
              <div style={{ flex:1, height:"2px", background:"linear-gradient(90deg,"+typeColor(r.type)+","+typeColor(r.type)+"80)", borderRadius:"2px" }} />
              <div style={{ fontSize:"13px", fontWeight:"600", color:"#1e1b4b" }}>{r.to}</div>
            </div>

            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:"8px" }}>
              {[
                { label:"Frequency", val:r.frequency },
                { label:"Fare",      val:r.fare },
                { label:"Stops",     val:`${r.stops} stops` },
              ].map(d=>(
                <div key={d.label} style={{ background:"#fafaf9", borderRadius:"8px", padding:"8px 10px", textAlign:"center" }}>
                  <div style={{ fontSize:"10px", color:"#9ca3af", marginBottom:"2px" }}>{d.label}</div>
                  <div style={{ fontSize:"12px", fontWeight:"700", color:"#374151" }}>{d.val}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
