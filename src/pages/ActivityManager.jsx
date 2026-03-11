import { useState } from "react";
import { COLORS } from "../data/constants";
import { ACTIVITY_MANAGER_DATA } from "../data/appData";

export default function ActivityManager({ setPage }) {
  const [activeTab, setActiveTab] = useState("all");

  const tabs = [
    { key: "all",       label: "All Activities" },
    { key: "published", label: "Published" },
    { key: "draft",     label: "Drafts" },
    { key: "graded",    label: "Graded" },
  ];

  const filtered = activeTab === "all"
    ? ACTIVITY_MANAGER_DATA
    : ACTIVITY_MANAGER_DATA.filter(a => a.status === activeTab);

  const statusColors = {
    graded:    { bg: "#dbeafe", color: "#1d4ed8" },
    published: { bg: "#dcfce7", color: "#15803d" },
    draft:     { bg: "#fef9c3", color: "#a16207" },
    closed:    { bg: "#f1f5f9", color: COLORS.muted },
  };

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
      {/* Hero */}
      <div style={{ background: "linear-gradient(135deg,#922b21 0%,#b03a2e 40%,#1e2d4d 100%)", padding: "22px 32px 20px", position: "relative", overflow: "hidden" }}>
        <div onClick={() => setPage("courses")} style={{ background: "none", border: "none", color: "rgba(255,255,255,.6)", fontSize: 12, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 5, marginBottom: 10 }}>← Back to Courses</div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 800, color: "#fff", marginBottom: 6 }}>Activity Manager</h1>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              {["📋 ITC-129 · Computer Organization","📅 S.Y. 2025–2026 · Semester 2","👨‍🏫 Prof. R. Santos"].map(s => (
                <span key={s} style={{ fontSize: 12, color: "rgba(255,255,255,.75)" }}>{s}</span>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={() => setPage("quizbuilder")} style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 16px", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer", border: "1.5px solid rgba(255,255,255,.3)", background: "rgba(255,255,255,.1)", color: "#fff" }}>🔧 Quiz Builder</button>
            <button style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 16px", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer", border: "none", background: "#f0a500", color: "#172240" }}>+ New Activity</button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ background: "#fff", borderBottom: `1px solid ${COLORS.border}`, display: "flex", padding: "0 32px", position: "sticky", top: 56, zIndex: 99 }}>
        {tabs.map(t => (
          <div key={t.key} onClick={() => setActiveTab(t.key)} style={{ padding: "14px 20px", fontSize: 13, fontWeight: activeTab === t.key ? 700 : 500, color: activeTab === t.key ? COLORS.navy : COLORS.muted, cursor: "pointer", borderBottom: `2.5px solid ${activeTab === t.key ? "#f0a500" : "transparent"}`, marginBottom: -1, transition: "all .15s" }}>{t.label}</div>
        ))}
      </div>

      {/* Content */}
      <div style={{ padding: "28px 32px", flex: 1, overflowY: "auto" }}>
        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 14, marginBottom: 22 }}>
          {[["📝","6","Total Activities","#38a169"],["✅","3","Graded","#3b82f6"],["📤","2","Published","#d97706"],["📝","1","Drafts","#c0392b"],["👥","40","Total Students","#f0a500"]].map(([icon, num, label, color]) => (
            <div key={label} style={{ background: "#fff", border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: "16px 18px", borderLeft: `4px solid ${color}` }}>
              <div style={{ fontSize: 22, marginBottom: 8 }}>{icon}</div>
              <div style={{ fontSize: 26, fontWeight: 800, color: COLORS.navy, lineHeight: 1 }}>{num}</div>
              <div style={{ fontSize: 11, color: COLORS.muted, marginTop: 4, fontWeight: 500 }}>{label}</div>
            </div>
          ))}
        </div>

        {/* Table */}
        <div style={{ background: "#fff", border: `1px solid ${COLORS.border}`, borderRadius: 12, overflow: "hidden" }}>
          <div style={{ padding: "15px 22px", borderBottom: `1px solid ${COLORS.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h3 style={{ fontSize: 14, fontWeight: 700 }}>📋 Activities</h3>
            <div style={{ display: "flex", alignItems: "center", gap: 8, background: COLORS.bg, border: `1.5px solid ${COLORS.border}`, borderRadius: 8, padding: "7px 12px" }}>
              <span style={{ color: COLORS.muted }}>🔍</span>
              <input placeholder="Search activities…" style={{ border: "none", background: "none", outline: "none", fontSize: 13, fontFamily: "inherit", color: COLORS.text }} />
            </div>
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr>
                {["Activity","Type","Submissions","Status","Due Date","Actions"].map(h => (
                  <th key={h} style={{ padding: "10px 18px", fontSize: 11, fontWeight: 700, color: COLORS.muted, textTransform: "uppercase", letterSpacing: ".07em", background: COLORS.bg, borderBottom: `1px solid ${COLORS.border}`, textAlign: "left" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(a => {
                const pct = Math.round((a.submitted / a.total) * 100);
                const sc  = statusColors[a.status] || statusColors.closed;
                return (
                  <tr key={a.id} onMouseEnter={e => e.currentTarget.style.background="#f8faff"} onMouseLeave={e => e.currentTarget.style.background="transparent"} style={{ cursor: "pointer" }}>
                    <td style={{ padding: "14px 18px", borderBottom: `1px solid ${COLORS.border}` }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{ width: 32, height: 32, borderRadius: 8, background: a.iconBg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15 }}>{a.icon}</div>
                        <div>
                          <div style={{ fontWeight: 700 }}>{a.name}</div>
                          <div style={{ fontSize: 11, color: COLORS.muted, marginTop: 2 }}>{a.course}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: "14px 18px", borderBottom: `1px solid ${COLORS.border}`, color: COLORS.muted }}>{a.type}</td>
                    <td style={{ padding: "14px 18px", borderBottom: `1px solid ${COLORS.border}` }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div style={{ width: 70, height: 6, background: COLORS.bg, borderRadius: 6, overflow: "hidden", border: `1px solid ${COLORS.border}` }}>
                          <div style={{ width: `${pct}%`, height: "100%", borderRadius: 6, background: pct === 100 ? COLORS.success : pct > 60 ? "#d97706" : COLORS.accent }} />
                        </div>
                        <span style={{ fontSize: 11, color: COLORS.muted }}>{a.submitted}/{a.total}</span>
                      </div>
                    </td>
                    <td style={{ padding: "14px 18px", borderBottom: `1px solid ${COLORS.border}` }}>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "3px 10px", borderRadius: 99, fontSize: 11, fontWeight: 700, background: sc.bg, color: sc.color }}>{a.status}</span>
                    </td>
                    <td style={{ padding: "14px 18px", borderBottom: `1px solid ${COLORS.border}`, color: COLORS.muted }}>{a.due}</td>
                    <td style={{ padding: "14px 18px", borderBottom: `1px solid ${COLORS.border}` }}>
                      <div style={{ display: "flex", gap: 6 }}>
                        {["Edit","Grade","View"].map(action => (
                          <button key={action} style={{ padding: "5px 12px", borderRadius: 6, fontSize: 11, fontWeight: 700, cursor: "pointer", border: `1.5px solid ${action === "Grade" ? COLORS.success : COLORS.border}`, background: action === "Grade" ? "#f0fdf4" : COLORS.bg, color: action === "Grade" ? COLORS.success : COLORS.text, fontFamily: "inherit" }}>{action}</button>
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
    </div>
  );
}
