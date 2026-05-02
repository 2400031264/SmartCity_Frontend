import React from "react";

const aqi = [
  { area:"Hitech City",   aqi:72,  level:"Moderate",                  color:"#f59e0b" },
  { area:"Banjara Hills", aqi:45,  level:"Good",                       color:"#10b981" },
  { area:"Secunderabad",  aqi:98,  level:"Unhealthy for Sensitive",    color:"#f97316" },
  { area:"Kukatpally",    aqi:60,  level:"Moderate",                   color:"#f59e0b" },
  { area:"LB Nagar",      aqi:38,  level:"Good",                       color:"#10b981" },
  { area:"Gachibowli",    aqi:55,  level:"Moderate",                   color:"#f59e0b" },
];

const parks = [
  { name:"KBR National Park",      area:"400 acres", icon:"🌲", facilities:["Jogging Track","Bird Watching","Nature Trails","Cycling Path"] },
  { name:"Lumbini Park",           area:"30 acres",  icon:"🏞️", facilities:["Lake View","Laser Show","Boating","Food Stalls"] },
  { name:"Nehru Zoological Park",  area:"380 acres", icon:"🦁", facilities:["Wildlife Safari","Kids Zone","Museum","Aquarium"] },
];

const aqiLabel = v => v<=50?"Good":v<=100?"Moderate":v<=150?"Unhealthy (Sensitive)":"Unhealthy";
const aqiIcon  = v => v<=50?"😊":v<=100?"😐":v<=150?"😷":"🚨";

export default function EnvironmentPage() {
  const avgAqi = Math.round(aqi.reduce((a,b)=>a+b.aqi,0)/aqi.length);
  const goodAreas = aqi.filter(a=>a.aqi<=50).length;

  return (
    <div style={{ padding:"28px", fontFamily:"'Segoe UI',sans-serif", background:"#f8f7ff", minHeight:"100vh" }}>

      {/* Header */}
      <div style={{ background:"linear-gradient(135deg,#064e3b,#10b981,#34d399)", borderRadius:"20px", padding:"32px", color:"white", marginBottom:"24px", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", right:"-40px", top:"-40px", width:"180px", height:"180px", borderRadius:"50%", background:"rgba(255,255,255,0.06)" }} />
        <div style={{ fontSize:"12px", opacity:0.6, letterSpacing:"2px", textTransform:"uppercase", marginBottom:"8px" }}>City Environment</div>
        <h1 style={{ margin:"0 0 6px 0", fontSize:"28px", fontWeight:"800" }}>🌿 Environment Monitor</h1>
        <p style={{ margin:0, opacity:0.8, fontSize:"14px" }}>Air quality, green spaces, and environmental health data</p>
        <div style={{ display:"flex", gap:"28px", marginTop:"20px" }}>
          <div><div style={{ fontSize:"32px", fontWeight:"800" }}>{avgAqi}</div><div style={{ fontSize:"11px", opacity:0.7 }}>City Avg AQI</div></div>
          <div><div style={{ fontSize:"32px", fontWeight:"800" }}>{goodAreas}</div><div style={{ fontSize:"11px", opacity:0.7 }}>Good Air Areas</div></div>
          <div><div style={{ fontSize:"32px", fontWeight:"800" }}>{parks.length}</div><div style={{ fontSize:"11px", opacity:0.7 }}>Green Spaces</div></div>
        </div>
      </div>

      {/* AQI Section */}
      <h2 style={{ fontSize:"16px", fontWeight:"700", color:"#1e1b4b", margin:"0 0 16px 0" }}>🌬️ Air Quality Index by Area</h2>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"14px", marginBottom:"28px" }}>
        {aqi.map(a => (
          <div key={a.area} style={{ background:"white", borderRadius:"16px", padding:"22px", boxShadow:"0 2px 8px rgba(0,0,0,0.06)", border:`1px solid ${a.color}30`, borderTop:`4px solid ${a.color}` }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:"10px" }}>
              <div style={{ fontWeight:"700", fontSize:"14px", color:"#1e1b4b" }}>{a.area}</div>
              <span style={{ fontSize:"22px" }}>{aqiIcon(a.aqi)}</span>
            </div>
            <div style={{ fontSize:"44px", fontWeight:"900", color:a.color, lineHeight:1 }}>{a.aqi}</div>
            <div style={{ fontSize:"12px", color:a.color, fontWeight:"600", marginTop:"6px" }}>{a.level}</div>
            {/* AQI bar */}
            <div style={{ marginTop:"12px", background:"#f3f4f6", borderRadius:"6px", height:"8px" }}>
              <div style={{ background:a.color, borderRadius:"6px", height:"8px", width:`${Math.min(a.aqi,200)/2}%` }} />
            </div>
          </div>
        ))}
      </div>

      {/* AQI Legend */}
      <div style={{ background:"white", borderRadius:"16px", padding:"20px", marginBottom:"28px", boxShadow:"0 2px 8px rgba(0,0,0,0.06)", border:"1px solid #f3f0ff" }}>
        <h3 style={{ margin:"0 0 14px 0", fontSize:"13px", fontWeight:"700", color:"#6b7280" }}>AQI SCALE REFERENCE</h3>
        <div style={{ display:"flex", gap:"12px", flexWrap:"wrap" }}>
          {[{r:"0–50",label:"Good",color:"#10b981"},{r:"51–100",label:"Moderate",color:"#f59e0b"},{r:"101–150",label:"Unhealthy (Sensitive)",color:"#f97316"},{r:"151+",label:"Unhealthy",color:"#ef4444"}].map(l=>(
            <div key={l.r} style={{ display:"flex", alignItems:"center", gap:"6px" }}>
              <div style={{ width:"12px", height:"12px", borderRadius:"50%", background:l.color }} />
              <span style={{ fontSize:"12px", color:"#374151" }}><strong>{l.r}</strong> — {l.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Parks Section */}
      <h2 style={{ fontSize:"16px", fontWeight:"700", color:"#1e1b4b", margin:"0 0 16px 0" }}>🌳 Parks & Green Spaces</h2>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"16px" }}>
        {parks.map(p => (
          <div key={p.name} style={{ background:"white", borderRadius:"16px", padding:"24px", boxShadow:"0 2px 8px rgba(0,0,0,0.06)", border:"1px solid #f3f0ff" }}>
            <div style={{ fontSize:"36px", marginBottom:"12px" }}>{p.icon}</div>
            <div style={{ fontWeight:"700", fontSize:"15px", color:"#1e1b4b", marginBottom:"4px" }}>{p.name}</div>
            <div style={{ fontSize:"12px", color:"#9ca3af", marginBottom:"14px" }}>📐 Area: {p.area}</div>
            <div style={{ display:"flex", flexDirection:"column", gap:"6px" }}>
              {p.facilities.map(f => (
                <div key={f} style={{ display:"flex", alignItems:"center", gap:"8px", fontSize:"13px", color:"#374151" }}>
                  <div style={{ width:"6px", height:"6px", borderRadius:"50%", background:"#10b981", flexShrink:0 }} />
                  {f}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
