import { COLORS } from "../data/constants";
import { RightSidebar } from "../components/UI";

export default function Dashboard({ user }) {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <div style={{ padding: "28px 28px 40px" }}>
      {/* Welcome Banner */}
      <div style={{ background: "linear-gradient(135deg,#0f3060 0%,#1a4f8a 50%,#1d5fa0 100%)", borderRadius: 18, padding: "28px 32px", display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24, position: "relative", overflow: "hidden", boxShadow: "0 8px 32px rgba(26,79,138,.3)" }}>
        <div style={{ position: "absolute", right: -40, top: -60, width: 300, height: 300, borderRadius: "50%", background: "rgba(255,255,255,.05)" }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <h2 style={{ fontFamily: "serif", fontSize: 22, fontWeight: 700, color: "#fff", marginBottom: 6 }}>{greeting}, {user.firstName}! 👋</h2>
          <p style={{ color: "rgba(255,255,255,.65)", fontSize: 14 }}>Welcome to Arellano University's Learning Management System.</p>
        </div>
        <div style={{ position: "relative", zIndex: 1, background: "rgba(255,255,255,.1)", border: "1px solid rgba(255,255,255,.2)", borderRadius: 12, padding: "16px 24px", textAlign: "center" }}>
          <div style={{ fontFamily: "serif", fontSize: 28, fontWeight: 700, color: "#fff" }}>S.Y. 2025–26</div>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,.55)", marginTop: 2 }}>2nd Semester</div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: 20 }}>
        {/* Announcement */}
        <div style={{ background: "#fff", border: `1px solid ${COLORS.border}`, borderRadius: 16, overflow: "hidden", boxShadow: "0 2px 12px rgba(0,0,0,.04)" }}>
          <div style={{ padding: "18px 24px", borderBottom: `1px solid ${COLORS.border}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <h3 style={{ fontSize: 15, fontWeight: 700, color: COLORS.text }}>📢 News / Announcement Page</h3>
            <span style={{ fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 20, background: "rgba(192,40,42,.1)", color: COLORS.accent, textTransform: "uppercase" }}>Official Notice</span>
          </div>
          <div style={{ padding: 24 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20 }}>
              <div style={{ width: 48, height: 48, borderRadius: 12, background: `linear-gradient(135deg,${COLORS.navy},#2563ad)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>🏛️</div>
              <div>
                <h4 style={{ fontSize: 15, fontWeight: 700, color: COLORS.text }}>Office for Student Affairs (OSA)</h4>
                <span style={{ fontSize: 12, color: COLORS.muted }}>Arellano University · March 5, 2026</span>
              </div>
            </div>

            <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.muted, letterSpacing: 1, textTransform: "uppercase", marginBottom: 10 }}>WARNING TO ALL STUDENTS</div>

            <div style={{ background: "linear-gradient(135deg,#c0282a,#a02020)", borderRadius: 12, padding: "14px 20px", display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
              <span>⚠️</span>
              <p style={{ color: "#fff", fontSize: 15, fontWeight: 700, letterSpacing: ".5px", textTransform: "uppercase" }}>BEWARE OF ONLINE SCAMS</p>
            </div>

            <div style={{ fontSize: 14, lineHeight: 1.75, color: "#374151" }}>
              <p style={{ marginBottom: 14 }}>It has come to our attention that several online scams are targeting students recently, including fake job offers, scholarship opportunities, and phishing emails.</p>
              <div style={{ background: COLORS.bg, borderRadius: 12, padding: "16px 20px", margin: "16px 0", borderLeft: `3px solid ${COLORS.navy}` }}>
                <h5 style={{ fontSize: 13, fontWeight: 700, color: COLORS.navyDark, marginBottom: 10 }}>Tips to Stay Safe:</h5>
                {["Verify the Source","Avoid Sharing Personal Information","Be Skeptical of Too-Good-To-Be-True Offers","Check for Secure Websites","Report Suspicious Activity"].map(tip => (
                  <div key={tip} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8, fontSize: 13, color: COLORS.text }}><span>✔</span> {tip}</div>
                ))}
              </div>
              <p style={{ marginBottom: 14 }}>Official payment transactions are done through <strong>Post Mail</strong> and the <strong>LMS</strong> only. AU does not communicate via SMS regarding tuition fees.</p>
              <p style={{ fontStyle: "italic", color: COLORS.navyDark, fontWeight: 500 }}>Stay vigilant and share this with your classmates!</p>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 20, paddingTop: 16, borderTop: `1px solid ${COLORS.border}`, marginTop: 16, flexWrap: "wrap" }}>
              {[["🌐","www.arellano.edu.ph"],["✉️","osa@arellano.edu.ph"],["📘","@ArellanoUniversityOSA"],["📞","8-734-7371 loc. 206"]].map(([icon, text]) => (
                <div key={text} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: COLORS.muted }}>{icon} {text}</div>
              ))}
            </div>
          </div>
        </div>

        <RightSidebar user={user} />
      </div>
    </div>
  );
}
