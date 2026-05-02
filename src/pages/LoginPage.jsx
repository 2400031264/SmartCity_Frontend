import React, { useState } from "react";
import { useApp } from "../context/AppContext";

export default function LoginPage({ onNavigateRegister }) {
  const { login } = useApp();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) { setError("Please enter email and password"); return; }
    setLoading(true); setError("");
    const result = await login(email, password, role);
    if (!result.success) setError(result.message || "Login failed. Check your credentials.");
    setLoading(false);
  };

  return (
    <div style={{ display:"flex", minHeight:"100vh", background:"linear-gradient(135deg,#f5f3ff,#eef2ff,#faf5ff)", alignItems:"center", justifyContent:"center", gap:"60px", padding:"40px", fontFamily:"'Segoe UI',sans-serif" }}>
      <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:"16px" }}>
        <div style={{ background:"white", borderRadius:"20px", padding:"40px", boxShadow:"0 4px 20px rgba(124,58,237,0.12)" }}>
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
            <rect x="10" y="20" width="60" height="50" rx="4" stroke="#7c3aed" strokeWidth="4" fill="none"/>
            <rect x="20" y="30" width="40" height="8" rx="2" fill="#7c3aed"/>
            <rect x="20" y="44" width="40" height="8" rx="2" fill="#7c3aed"/>
            <rect x="30" y="58" width="20" height="12" rx="2" fill="#7c3aed"/>
          </svg>
        </div>
        <h1 style={{ fontSize:"28px", fontWeight:"800", color:"#1a1a2e", margin:0 }}>Smart City Application</h1>
        <p style={{ fontSize:"14px", color:"#666", margin:0 }}>Managing cities for a better tomorrow</p>
      </div>

      <div style={{ background:"white", borderRadius:"20px", padding:"48px", width:"440px", boxShadow:"0 8px 32px rgba(124,58,237,0.1)" }}>
        <h2 style={{ fontSize:"28px", fontWeight:"800", margin:"0 0 8px 0", textAlign:"center" }}>Welcome Back</h2>
        <p style={{ color:"#666", textAlign:"center", margin:"0 0 32px 0", fontSize:"14px" }}>Sign in to access your Smart City dashboard</p>

        {error && <div style={{ background:"#fee2e2", color:"#dc2626", padding:"12px", borderRadius:"8px", marginBottom:"16px", fontSize:"14px" }}>{error}</div>}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom:"18px" }}>
            <label style={{ display:"block", fontWeight:"600", marginBottom:"8px", fontSize:"14px" }}>Email Address</label>
            <div style={{ position:"relative" }}>
              <span style={{ position:"absolute", left:"12px", top:"50%", transform:"translateY(-50%)", color:"#999" }}>✉</span>
              <input style={{ width:"100%", padding:"12px 12px 12px 36px", border:"none", borderRadius:"10px", background:"#f5f3ff", fontSize:"14px", boxSizing:"border-box", outline:"none" }}
                type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} />
            </div>
          </div>

          <div style={{ marginBottom:"18px" }}>
            <label style={{ display:"block", fontWeight:"600", marginBottom:"8px", fontSize:"14px" }}>Password</label>
            <div style={{ position:"relative" }}>
              <span style={{ position:"absolute", left:"12px", top:"50%", transform:"translateY(-50%)", color:"#999" }}>🔒</span>
              <input style={{ width:"100%", padding:"12px 12px 12px 36px", border:"none", borderRadius:"10px", background:"#f5f3ff", fontSize:"14px", boxSizing:"border-box", outline:"none" }}
                type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} />
            </div>
          </div>

          <div style={{ marginBottom:"18px" }}>
            <label style={{ display:"block", fontWeight:"600", marginBottom:"8px", fontSize:"14px" }}>Login As</label>
            <select style={{ width:"100%", padding:"12px", border:"1px solid #ddd6fe", borderRadius:"10px", fontSize:"14px", background:"white", outline:"none" }}
              value={role} onChange={e => setRole(e.target.value)}>
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <div style={{ background:"#f5f3ff", border:"1px solid #ddd6fe", borderRadius:"10px", padding:"14px", marginBottom:"24px", fontSize:"13px", color:"#7c3aed", display:"flex", gap:"8px" }}>
            <span>ℹ</span>
            <div><strong>Demo Credentials:</strong><br/>Admin: admin@smartcity.com / admin123<br/>User: user@smartcity.com / user123</div>
          </div>

          <button type="submit" disabled={loading}
            style={{ width:"100%", padding:"14px", background:"linear-gradient(135deg,#7c3aed,#4f46e5)", color:"white", border:"none", borderRadius:"10px", fontSize:"16px", fontWeight:"700", cursor:"pointer", marginBottom:"20px" }}>
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p style={{ textAlign:"center", fontSize:"14px", color:"#666" }}>
          Don't have an account?{" "}
          <span style={{ color:"#7c3aed", fontWeight:"600", cursor:"pointer" }} onClick={onNavigateRegister}>Register here</span>
        </p>
      </div>
    </div>
  );
}
