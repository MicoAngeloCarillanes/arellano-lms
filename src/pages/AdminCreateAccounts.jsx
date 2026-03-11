import { useState } from "react";
import { COLORS } from "../data/constants";
import { ACCOUNTS } from "../data/appData";
import { Avatar } from "../components/UI";

export default function AdminCreateAccounts() {
  const [role, setRole]           = useState("student");
  const [showModal, setShowModal] = useState(false);
  const [accounts]                = useState(ACCOUNTS);

  const roleColors = {
    student: { bg: "#dbeafe", color: "#1d4ed8" },
    teacher: { bg: "#dcfce7", color: "#15803d" },
    admin:   { bg: "#fef3c7", color: "#b45309" },
  };

  return (
    <div style={{ flex: 1, overflowY: "auto", padding: 24, display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Hero Banner */}
      <div style={{ background: `linear-gradient(135deg,${COLORS.navy} 0%,#1e3055 100%)`, borderRadius: 10, padding: "22px 28px", display: "flex", alignItems: "center", justifyContent: "space-between", color: "#fff" }}>
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 700 }}>Account Management</h2>
          <p style={{ fontSize: 13, color: "rgba(255,255,255,.7)", marginTop: 4 }}>Create and manage student, teacher, and admin accounts.</p>
        </div>
        <div style={{ background: "rgba(255,255,255,.15)", border: "1px solid rgba(255,255,255,.25)", borderRadius: 8, padding: "10px 20px", textAlign: "center" }}>
          <div style={{ fontSize: 20, fontWeight: 800 }}>S.Y. 2025–26</div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,.7)" }}>2nd Semester</div>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14 }}>
        {[["👥","247","Total Students","#dbeafe"],["👨‍🏫","32","Teachers","#dcfce7"],["⚙","5","Admins","#fef9c3"],["⏳","8","Pending","#fee2e2"]].map(([icon, num, label, bg]) => (
          <div key={label} style={{ background: "#fff", borderRadius: 10, padding: "16px 18px", border: `1px solid ${COLORS.border}`, display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 42, height: 42, borderRadius: 10, background: bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>{icon}</div>
            <div>
              <div style={{ fontSize: 22, fontWeight: 800, color: COLORS.navy, lineHeight: 1 }}>{num}</div>
              <div style={{ fontSize: 12, color: COLORS.muted, marginTop: 2 }}>{label}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 20 }}>
        {/* Account Table */}
        <div style={{ background: "#fff", borderRadius: 10, border: `1px solid ${COLORS.border}`, overflow: "hidden" }}>
          <div style={{ padding: "16px 20px", borderBottom: `1px solid ${COLORS.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 14, fontWeight: 700, display: "flex", alignItems: "center", gap: 8 }}>👥 Account List</span>
            <button onClick={() => setShowModal(true)} style={{ background: COLORS.navy, color: "#fff", border: "none", borderRadius: 7, padding: "8px 18px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>+ Create Account</button>
          </div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr>
                  {["ID","Name","Email","Role","Status","Actions"].map(h => (
                    <th key={h} style={{ padding: "10px 14px", fontSize: 11, fontWeight: 700, color: COLORS.muted, textTransform: "uppercase", letterSpacing: ".05em", background: COLORS.bg, borderBottom: `1px solid ${COLORS.border}`, textAlign: "left" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {accounts.map(a => {
                  const rc = roleColors[a.role];
                  return (
                    <tr key={a.id} onMouseEnter={e => e.currentTarget.style.background="#f7f9fc"} onMouseLeave={e => e.currentTarget.style.background="transparent"}>
                      <td style={{ padding: "11px 14px", borderBottom: `1px solid ${COLORS.border}`, color: COLORS.muted, fontSize: 12 }}>{a.id}</td>
                      <td style={{ padding: "11px 14px", borderBottom: `1px solid ${COLORS.border}` }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <Avatar initials={a.name.split(" ").map(n => n[0]).slice(0,2).join("")} size={30} />
                          <div>
                            <div style={{ fontWeight: 600 }}>{a.name}</div>
                            <div style={{ fontSize: 11, color: COLORS.muted }}>{a.year}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: "11px 14px", borderBottom: `1px solid ${COLORS.border}`, color: COLORS.muted }}>{a.email}</td>
                      <td style={{ padding: "11px 14px", borderBottom: `1px solid ${COLORS.border}` }}>
                        <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "3px 9px", borderRadius: 20, fontSize: 11, fontWeight: 700, background: rc.bg, color: rc.color }}>{a.role}</span>
                      </td>
                      <td style={{ padding: "11px 14px", borderBottom: `1px solid ${COLORS.border}` }}>
                        <div style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 12 }}>
                          <div style={{ width: 7, height: 7, borderRadius: "50%", background: a.status === "active" ? COLORS.success : a.status === "pending" ? "#f39c12" : COLORS.muted }} />
                          {a.status}
                        </div>
                      </td>
                      <td style={{ padding: "11px 14px", borderBottom: `1px solid ${COLORS.border}` }}>
                        <div style={{ display: "flex", gap: 6 }}>
                          {["Edit","Reset PW"].map(act => (
                            <button key={act} style={{ padding: "5px 10px", borderRadius: 6, fontSize: 11, fontWeight: 700, cursor: "pointer", border: `1px solid ${COLORS.border}`, background: COLORS.bg, color: COLORS.text, fontFamily: "inherit" }}>{act}</button>
                          ))}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Panel */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Quick Create */}
          <div style={{ background: "#fff", borderRadius: 10, border: `1px solid ${COLORS.border}`, overflow: "hidden" }}>
            <div style={{ padding: "16px 20px", borderBottom: `1px solid ${COLORS.border}` }}>
              <span style={{ fontSize: 14, fontWeight: 700 }}>⚡ Quick Create</span>
            </div>
            <div style={{ padding: 20 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: COLORS.text, display: "block", marginBottom: 5 }}>Account Type</label>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, marginBottom: 14 }}>
                {[["🎓","Student","student"],["👨‍🏫","Teacher","teacher"],["⚙","Admin","admin"]].map(([icon, label, key]) => (
                  <div key={key} onClick={() => setRole(key)} style={{ border: `2px solid ${role === key ? COLORS.navy : COLORS.border}`, borderRadius: 8, padding: "12px 10px", textAlign: "center", cursor: "pointer", background: role === key ? COLORS.navy : COLORS.bg }}>
                    <div style={{ fontSize: 20, marginBottom: 4 }}>{icon}</div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: role === key ? "#fff" : COLORS.text }}>{label}</div>
                  </div>
                ))}
              </div>
              {[["First Name",""],["Last Name",""],["Student/Employee ID",""],["Email Address",""]].map(([label]) => (
                <div key={label} style={{ marginBottom: 12 }}>
                  <label style={{ fontSize: 12, fontWeight: 600, color: COLORS.text, display: "block", marginBottom: 4 }}>{label}</label>
                  <input style={{ width: "100%", padding: "9px 12px", border: `1px solid ${COLORS.border}`, borderRadius: 7, fontSize: 13, fontFamily: "inherit", background: COLORS.bg, outline: "none" }} />
                </div>
              ))}
              <button onClick={() => setShowModal(true)} style={{ width: "100%", background: COLORS.success, color: "#fff", border: "none", borderRadius: 7, padding: 10, fontSize: 13, fontWeight: 600, cursor: "pointer", marginTop: 4 }}>✓ Create Account</button>
            </div>
          </div>

          {/* Recent Activity */}
          <div style={{ background: "#fff", borderRadius: 10, border: `1px solid ${COLORS.border}`, overflow: "hidden" }}>
            <div style={{ padding: "16px 20px", borderBottom: `1px solid ${COLORS.border}` }}>
              <span style={{ fontSize: 14, fontWeight: 700 }}>📋 Recent Activity</span>
            </div>
            <div style={{ padding: "4px 20px 16px" }}>
              {[["create","Created account for Mico Angelo M. Carillanes","2 mins ago"],["edit","Updated profile for Prof. R. Santos","1 hr ago"],["create","Created account for Andrea Cruz","3 hrs ago"],["delete","Deactivated: 2019-00032 (Inactive)","Yesterday"]].map(([type, text, time]) => (
                <div key={text} style={{ display: "flex", gap: 10, padding: "10px 0", borderBottom: `1px solid ${COLORS.border}` }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", marginTop: 5, flexShrink: 0, background: type === "create" ? COLORS.success : type === "edit" ? "#2980b9" : COLORS.accent }} />
                  <div>
                    <div style={{ fontSize: 12, lineHeight: 1.4 }}>{text}</div>
                    <div style={{ fontSize: 11, color: COLORS.muted, marginTop: 2 }}>{time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Create Modal */}
      {showModal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 999 }} onClick={() => setShowModal(false)}>
          <div style={{ background: "#fff", borderRadius: 12, width: 480, maxHeight: "90vh", overflowY: "auto", boxShadow: "0 20px 60px rgba(0,0,0,.25)" }} onClick={e => e.stopPropagation()}>
            <div style={{ padding: "18px 22px", borderBottom: `1px solid ${COLORS.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h3 style={{ fontSize: 15, fontWeight: 700 }}>Create New Account</h3>
              <button onClick={() => setShowModal(false)} style={{ background: "none", border: "none", fontSize: 18, cursor: "pointer", color: COLORS.muted, lineHeight: 1 }}>✕</button>
            </div>
            <div style={{ padding: 22 }}>
              {[["First Name","Last Name"],["Student/Employee ID","Email"],["Department","Year/Section"],["Password","Confirm Password"]].map((pair, pi) => (
                <div key={pi} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
                  {pair.map(label => (
                    <div key={label}>
                      <label style={{ fontSize: 12, fontWeight: 600, color: COLORS.text, display: "block", marginBottom: 4 }}>{label}</label>
                      <input type={label.toLowerCase().includes("password") ? "password" : "text"} style={{ width: "100%", padding: "9px 12px", border: `1px solid ${COLORS.border}`, borderRadius: 7, fontSize: 13, fontFamily: "inherit", background: COLORS.bg, outline: "none" }} />
                    </div>
                  ))}
                </div>
              ))}
              <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
                <button onClick={() => setShowModal(false)} style={{ flex: 1, background: COLORS.success, color: "#fff", border: "none", borderRadius: 7, padding: 10, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Create Account</button>
                <button onClick={() => setShowModal(false)} style={{ padding: "10px 20px", border: `1px solid ${COLORS.border}`, borderRadius: 7, fontSize: 13, fontWeight: 600, cursor: "pointer", background: "transparent", color: COLORS.text }}>Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
