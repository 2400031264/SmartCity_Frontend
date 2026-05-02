import React, { useState } from "react";
import { useApp } from "../context/AppContext";

export default function ReportIssue() {
  const { addIssue, issues } = useApp();
  const [form, setForm] = useState({ type:"", title:"", location:"", description:"", reportedBy:"" });
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.type || !form.title || !form.location || !form.description) { alert("Please fill all required fields"); return; }
    setLoading(true);
    const result = await addIssue(form);
    if (result.success) {
      setSuccess(true);
      setForm({ type:"", title:"", location:"", description:"", reportedBy:"" });
      setStep(1);
      setTimeout(() => setSuccess(false), 4000);
    }
    setLoading(false);
  };

  const sc = s => s==="pending"?"#f43f5e":s==="in-progress"?"#6366f1":"#10b981";
  const issueTypes = ["Road","Utilities","Parks","Public Safety","Waste Management","Water Supply","Streetlights","Drainage","Other"];

  return (
    <div style={{ padding:"28px", fontFamily:"'Segoe UI',sans-serif", background:"#f8f7ff", minHeight:"100vh" }}>

      {/* Header */}
      <div style={{ background:"linear-gradient(135deg,#4f46e5,#7c3aed,#9333ea)", borderRadius:"20px", padding:"32px", color:"white", marginBottom:"28px", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", right:"-40px", top:"-40px", width:"160px", height:"160px", borderRadius:"50%", background:"rgba(255,255,255,0.05)" }} />
        <div style={{ fontSize:"12px", opacity:0.6, letterSpacing:"2px", textTransform:"uppercase", marginBottom:"8px" }}>Citizen Portal</div>
        <h1 style={{ margin:"0 0 6px 0", fontSize:"28px", fontWeight:"800" }}>📝 Report an Issue</h1>
        <p style={{ margin:0, opacity:0.8, fontSize:"14px" }}>Help us improve the city by reporting problems you notice.</p>
        {/* Stats row */}
        <div style={{ display:"flex", gap:"24px", marginTop:"20px", flexWrap:"wrap" }}>
          {[
            { label:"Total Reports", val:issues.length },
            { label:"Pending",       val:issues.filter(i=>i.status==="pending").length },
            { label:"Resolved",      val:issues.filter(i=>i.status==="resolved").length },
          ].map(s => (
            <div key={s.label} style={{ textAlign:"center" }}>
              <div style={{ fontSize:"26px", fontWeight:"800" }}>{s.val}</div>
              <div style={{ fontSize:"11px", opacity:0.7 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Success Banner */}
      {success && (
        <div style={{ background:"#f0fdf4", border:"1px solid #86efac", borderRadius:"12px", padding:"16px 20px", marginBottom:"20px", display:"flex", gap:"12px", alignItems:"center" }}>
          <span style={{ fontSize:"22px" }}>✅</span>
          <div>
            <div style={{ fontWeight:"700", color:"#16a34a" }}>Issue reported successfully!</div>
            <div style={{ fontSize:"13px", color:"#4ade80" }}>Thank you for helping improve our city. We'll review it shortly.</div>
          </div>
        </div>
      )}

      <div style={{ display:"grid", gridTemplateColumns:"1fr 380px", gap:"24px" }}>
        {/* Form Card */}
        <div style={{ background:"white", borderRadius:"16px", padding:"32px", boxShadow:"0 2px 8px rgba(0,0,0,0.06)", border:"1px solid #f3f0ff" }}>
          <h3 style={{ margin:"0 0 6px 0", fontSize:"16px", fontWeight:"700", color:"#1e1b4b" }}>⚠️ Issue Report Form</h3>
          <p style={{ color:"#9ca3af", fontSize:"13px", margin:"0 0 28px 0" }}>Fields marked with * are required</p>

          <form onSubmit={handleSubmit}>
            {/* Issue Type — visual grid */}
            <div style={{ marginBottom:"24px" }}>
              <label style={{ fontWeight:"700", fontSize:"13px", color:"#374151", display:"block", marginBottom:"10px" }}>Issue Type *</label>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"8px" }}>
                {issueTypes.map(t => (
                  <button type="button" key={t}
                    onClick={() => setForm({...form, type:t})}
                    style={{ padding:"10px 8px", borderRadius:"10px", border:`2px solid ${form.type===t?"#7c3aed":"#e5e7eb"}`, background: form.type===t?"#f5f3ff":"white", color: form.type===t?"#7c3aed":"#6b7280", fontWeight: form.type===t?"700":"500", fontSize:"12px", cursor:"pointer", transition:"all 0.15s" }}>
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginBottom:"20px" }}>
              <label style={{ fontWeight:"700", fontSize:"13px", color:"#374151", display:"block", marginBottom:"8px" }}>Issue Title *</label>
              <input style={{ width:"100%", padding:"13px 16px", border:"2px solid #e5e7eb", borderRadius:"10px", fontSize:"14px", boxSizing:"border-box", outline:"none", background:"#fafaf9", fontFamily:"inherit" }}
                placeholder="Briefly describe the issue..." value={form.title} onChange={e=>setForm({...form,title:e.target.value})} />
            </div>

            <div style={{ marginBottom:"20px" }}>
              <label style={{ fontWeight:"700", fontSize:"13px", color:"#374151", display:"block", marginBottom:"8px" }}>📍 Location *</label>
              <input style={{ width:"100%", padding:"13px 16px", border:"2px solid #e5e7eb", borderRadius:"10px", fontSize:"14px", boxSizing:"border-box", outline:"none", background:"#fafaf9", fontFamily:"inherit" }}
                placeholder="Enter exact address or landmark..." value={form.location} onChange={e=>setForm({...form,location:e.target.value})} />
            </div>

            <div style={{ marginBottom:"20px" }}>
              <label style={{ fontWeight:"700", fontSize:"13px", color:"#374151", display:"block", marginBottom:"8px" }}>Description *</label>
              <textarea style={{ width:"100%", padding:"13px 16px", border:"2px solid #e5e7eb", borderRadius:"10px", fontSize:"14px", boxSizing:"border-box", outline:"none", background:"#fafaf9", height:"120px", resize:"vertical", fontFamily:"inherit" }}
                placeholder="Provide as much detail as possible about the problem..." value={form.description} onChange={e=>setForm({...form,description:e.target.value})} />
            </div>

            <div style={{ marginBottom:"28px" }}>
              <label style={{ fontWeight:"700", fontSize:"13px", color:"#374151", display:"block", marginBottom:"8px" }}>Your Name <span style={{ color:"#9ca3af", fontWeight:"400" }}>(Optional)</span></label>
              <input style={{ width:"100%", padding:"13px 16px", border:"2px solid #e5e7eb", borderRadius:"10px", fontSize:"14px", boxSizing:"border-box", outline:"none", background:"#fafaf9", fontFamily:"inherit" }}
                placeholder="Anonymous by default" value={form.reportedBy} onChange={e=>setForm({...form,reportedBy:e.target.value})} />
            </div>

            <button type="submit" disabled={loading}
              style={{ width:"100%", padding:"15px", background:"linear-gradient(135deg,#4f46e5,#7c3aed)", color:"white", border:"none", borderRadius:"12px", fontSize:"15px", fontWeight:"700", cursor:"pointer", boxShadow:"0 4px 12px rgba(124,58,237,0.4)" }}>
              {loading ? "Submitting..." : "✈️ Submit Report"}
            </button>
          </form>
        </div>

        {/* Right Column */}
        <div style={{ display:"flex", flexDirection:"column", gap:"16px" }}>
          {/* Guidelines */}
          <div style={{ background:"linear-gradient(135deg,#f5f3ff,#ede9fe)", borderRadius:"16px", padding:"24px", border:"1px solid #ddd6fe" }}>
            <h3 style={{ margin:"0 0 12px 0", fontSize:"14px", fontWeight:"700", color:"#4f46e5" }}>📋 Reporting Guidelines</h3>
            {[
              "Specify the exact location or landmark",
              "Provide clear and detailed description",
              "Include timing info if relevant",
              "Choose the most appropriate category",
              "Track your report status below",
            ].map((tip, i) => (
              <div key={i} style={{ display:"flex", gap:"8px", marginBottom:"8px" }}>
                <div style={{ width:"20px", height:"20px", borderRadius:"50%", background:"#7c3aed", color:"white", fontSize:"10px", fontWeight:"700", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>{i+1}</div>
                <span style={{ fontSize:"13px", color:"#4b5563" }}>{tip}</span>
              </div>
            ))}
          </div>

          {/* Recent Reports Feed */}
          <div style={{ background:"white", borderRadius:"16px", padding:"24px", boxShadow:"0 2px 8px rgba(0,0,0,0.06)", border:"1px solid #f3f0ff", flex:1 }}>
            <h3 style={{ margin:"0 0 4px 0", fontSize:"14px", fontWeight:"700", color:"#1e1b4b" }}>📰 Recent Reports</h3>
            <p style={{ color:"#9ca3af", fontSize:"12px", margin:"0 0 16px 0" }}>Latest community submissions</p>
            <div style={{ display:"flex", flexDirection:"column", gap:"10px", maxHeight:"320px", overflowY:"auto" }}>
              {issues.length===0 && <div style={{ textAlign:"center", color:"#9ca3af", padding:"20px", fontSize:"13px" }}>No reports yet.</div>}
              {issues.slice(0,6).map(issue => (
                <div key={issue.id} style={{ padding:"12px", background:"#fafaf9", borderRadius:"10px" }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:"4px" }}>
                    <span style={{ fontWeight:"600", fontSize:"12px", color:"#1e1b4b" }}>{issue.title}</span>
                    <span style={{ background:sc(issue.status)+"20", color:sc(issue.status), fontSize:"9px", fontWeight:"700", padding:"2px 6px", borderRadius:"8px", whiteSpace:"nowrap", marginLeft:"6px" }}>{issue.status}</span>
                  </div>
                  <div style={{ fontSize:"11px", color:"#9ca3af" }}>📍 {issue.location}</div>
                  {issue.date && <div style={{ fontSize:"10px", color:"#d1d5db", marginTop:"2px" }}>🕐 {issue.date}</div>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
