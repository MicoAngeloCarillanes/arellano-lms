import { useState } from "react";

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("student");
  const [password, setPassword] = useState("password");
  const [error, setError]     = useState(false);
  const [loading, setLoading] = useState(false);

  const doLogin = () => {
    if (!username || password.length < 4) { setError(true); return; }
    setLoading(true); setError(false);
    setTimeout(() => { setLoading(false); onLogin(username); }, 800);
  };

  return (
    <div style={{ position: "fixed", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", background: "#0d2545", overflow: "hidden", zIndex: 9999 }}>
      <style>{`*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; } body { overflow: hidden; } input, select, textarea, button { font-family: inherit; }`}</style>
      {/* Background layers */}
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 80% 60% at 20% 50%,rgba(26,79,138,.8) 0%,transparent 60%),radial-gradient(ellipse 60% 80% at 80% 30%,rgba(192,40,42,.25) 0%,transparent 55%),radial-gradient(ellipse 70% 70% at 60% 80%,rgba(15,48,96,.9) 0%,transparent 60%)", backgroundColor: "#07172e" }} />
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.03) 1px,transparent 1px)", backgroundSize: "44px 44px" }} />

      {/* Card */}
      <div style={{ position: "relative", zIndex: 2, width: "100%", maxWidth: 460, margin: 24, background: "rgba(255,255,255,.06)", backdropFilter: "blur(24px)", WebkitBackdropFilter: "blur(24px)", border: "1px solid rgba(255,255,255,.12)", borderRadius: 24, padding: "48px 44px", boxShadow: "0 32px 80px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.1)" }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 40 }}>
          <div style={{ width: 64, height: 64, borderRadius: "50%", background: "linear-gradient(135deg,#f5c942,#e07b1a)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30, boxShadow: "0 4px 20px rgba(0,0,0,.4)" }}>🏛️</div>
          <div>
            <h1 style={{ fontFamily: "serif", fontSize: 22, fontWeight: 700, color: "#fff", lineHeight: 1.2 }}>Arellano University</h1>
            <span style={{ fontSize: 13, color: "rgba(255,255,255,.55)" }}>Jose Abad Santos College</span>
          </div>
        </div>

        <p style={{ fontSize: 15, fontWeight: 600, color: "rgba(255,255,255,.5)", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: 8 }}>Student Portal</p>
        <h2 style={{ fontFamily: "serif", fontSize: 26, fontWeight: 700, color: "#fff", marginBottom: 32, lineHeight: 1.3 }}>Sign in to your account</h2>

        {error && (
          <div style={{ background: "rgba(192,40,42,.15)", border: "1px solid rgba(192,40,42,.35)", borderRadius: 10, padding: "12px 14px", color: "#fca5a5", fontSize: 13, marginBottom: 18 }}>
            ⚠ Invalid credentials. Use: <strong>student / password</strong>
          </div>
        )}

        {/* Username */}
        <div style={{ marginBottom: 16, position: "relative" }}>
          <span style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: "rgba(255,255,255,.35)", fontSize: 16 }}>👤</span>
          <input value={username} onChange={e => setUsername(e.target.value)} onKeyDown={e => e.key === "Enter" && doLogin()} placeholder="Username or Student ID" style={{ width: "100%", background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.12)", borderRadius: 12, padding: "14px 16px 14px 44px", color: "#fff", fontSize: 15, fontFamily: "inherit", outline: "none" }} />
        </div>

        {/* Password */}
        <div style={{ marginBottom: 16, position: "relative" }}>
          <span style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: "rgba(255,255,255,.35)", fontSize: 16 }}>🔒</span>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} onKeyDown={e => e.key === "Enter" && doLogin()} placeholder="Password" style={{ width: "100%", background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.12)", borderRadius: 12, padding: "14px 16px 14px 44px", color: "#fff", fontSize: 15, fontFamily: "inherit", outline: "none" }} />
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 24, marginTop: 4 }}>
          <input type="checkbox" defaultChecked style={{ width: 16, height: 16, accentColor: "#2563ad", cursor: "pointer" }} />
          <label style={{ fontSize: 14, color: "rgba(255,255,255,.55)", cursor: "pointer" }}>Remember username</label>
        </div>

        <button onClick={doLogin} style={{ width: "100%", background: "linear-gradient(135deg,#2563ad,#0f3060)", border: "none", borderRadius: 12, padding: 15, color: "#fff", fontSize: 15, fontWeight: 700, fontFamily: "inherit", letterSpacing: ".3px", cursor: "pointer", boxShadow: "0 4px 20px rgba(26,79,138,.5)", opacity: loading ? .7 : 1 }}>
          {loading ? "Signing in…" : "Login →"}
        </button>

        <div style={{ textAlign: "center", marginTop: 20, fontSize: 13, color: "rgba(255,255,255,.4)" }}>
          <a style={{ color: "#6ea8fe", textDecoration: "none", cursor: "pointer" }}>Forgot username or password?</a>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 32, paddingTop: 24, borderTop: "1px solid rgba(255,255,255,.08)", color: "rgba(255,255,255,.3)", fontSize: 13, cursor: "pointer" }}>
          <span>🔒</span> Data Privacy Notice
        </div>
      </div>
    </div>
  );
}
