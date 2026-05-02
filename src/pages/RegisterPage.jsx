import React, { useState } from "react";
import { useApp } from "../context/AppContext";

export default function RegisterPage({ onNavigateLogin }) {
  const { register } = useApp();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !password) { setError("Please fill all fields"); return; }
    if (password !== confirmPassword) { setError("Passwords do not match"); return; }
    setLoading(true); setError("");
    const result = await register(name, email, password);
    if (!result.success) setError(result.message || "Registration failed");
    setLoading(false);
  };

  return (
    <div style={styles.container}>
      <div style={styles.leftPanel}>
        <div style={styles.logoCard}>
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
            <rect x="10" y="20" width="60" height="50" rx="4" stroke="#7c3aed" strokeWidth="4" fill="none"/>
            <rect x="20" y="30" width="40" height="8" rx="2" fill="#7c3aed"/>
            <rect x="20" y="44" width="40" height="8" rx="2" fill="#7c3aed"/>
            <rect x="30" y="58" width="20" height="12" rx="2" fill="#7c3aed"/>
            <circle cx="40" cy="12" r="8" fill="#7c3aed"/>
          </svg>
        </div>
        <h1 style={styles.appTitle}>Join Smart City</h1>
        <p style={styles.appSubtitle}>Be part of building a smarter future</p>
      </div>
      <div style={styles.rightPanel}>
        <div style={styles.formCard}>
          <h2 style={styles.formTitle}>Create Account</h2>
          <p style={styles.formSubtitle}>Register to access Smart City services</p>
          {error && <div style={styles.error}>{error}</div>}
          <form onSubmit={handleSubmit}>
            {[
              { label: "Full Name", value: name, set: setName, type: "text", placeholder: "John Doe", icon: "👤" },
              { label: "Email Address", value: email, set: setEmail, type: "email", placeholder: "you@example.com", icon: "✉" },
              { label: "Password", value: password, set: setPassword, type: "password", placeholder: "••••••••", icon: "🔒" },
              { label: "Confirm Password", value: confirmPassword, set: setConfirmPassword, type: "password", placeholder: "••••••••", icon: "🔒" },
            ].map((f) => (
              <div key={f.label} style={styles.field}>
                <label style={styles.label}>{f.label}</label>
                <div style={styles.inputWrapper}>
                  <span style={styles.icon}>{f.icon}</span>
                  <input style={styles.input} type={f.type} placeholder={f.placeholder}
                    value={f.value} onChange={(e) => f.set(e.target.value)} />
                </div>
              </div>
            ))}
            <div style={styles.infoBox}>ℹ New users will be registered with User role by default</div>
            <button type="submit" style={styles.submitBtn} disabled={loading}>
              {loading ? "Creating..." : "Create Account"}
            </button>
          </form>
          <p style={styles.link}>
            Already have an account?{" "}
            <span style={styles.linkText} onClick={onNavigateLogin}>Sign in here</span>
          </p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex", minHeight: "100vh",
    background: "linear-gradient(135deg, #f5f3ff, #eef2ff, #faf5ff)",
    alignItems: "center", justifyContent: "center", gap: "60px", padding: "40px",
    fontFamily: "'Segoe UI', sans-serif",
  },
  leftPanel: { display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" },
  logoCard: {
    background: "white", borderRadius: "20px", padding: "40px",
    boxShadow: "0 4px 20px rgba(124,58,237,0.12)", marginBottom: "8px",
    display: "flex", justifyContent: "center", alignItems: "center",
  },
  appTitle: { fontSize: "28px", fontWeight: "800", color: "#1a1a2e", margin: 0 },
  appSubtitle: { fontSize: "14px", color: "#666", margin: 0 },
  rightPanel: { display: "flex", alignItems: "center" },
  formCard: {
    background: "white", borderRadius: "20px", padding: "48px",
    width: "440px", boxShadow: "0 8px 32px rgba(124,58,237,0.1)",
  },
  formTitle: { fontSize: "28px", fontWeight: "800", margin: "0 0 8px 0", textAlign: "center" },
  formSubtitle: { color: "#666", textAlign: "center", margin: "0 0 28px 0", fontSize: "14px" },
  error: { background: "#fee2e2", color: "#dc2626", padding: "12px", borderRadius: "8px", marginBottom: "16px", fontSize: "14px" },
  field: { marginBottom: "18px" },
  label: { display: "block", fontWeight: "600", marginBottom: "8px", fontSize: "14px" },
  inputWrapper: { position: "relative", display: "flex", alignItems: "center" },
  icon: { position: "absolute", left: "12px", fontSize: "16px", color: "#999" },
  input: {
    width: "100%", padding: "12px 12px 12px 40px", border: "none",
    borderRadius: "10px", background: "#f5f3ff", fontSize: "14px",
    boxSizing: "border-box", outline: "none",
  },
  infoBox: {
    background: "#f5f3ff", border: "1px solid #ddd6fe", borderRadius: "10px",
    padding: "12px 16px", fontSize: "13px", color: "#7c3aed", marginBottom: "20px",
  },
  submitBtn: {
    width: "100%", padding: "14px",
    background: "linear-gradient(135deg, #7c3aed, #4f46e5)",
    color: "white", border: "none", borderRadius: "10px",
    fontSize: "16px", fontWeight: "700", cursor: "pointer", marginBottom: "20px",
  },
  link: { textAlign: "center", fontSize: "14px", color: "#666" },
  linkText: { color: "#7c3aed", fontWeight: "600", cursor: "pointer" },
};
