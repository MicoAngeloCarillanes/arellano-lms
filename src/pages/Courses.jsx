import { useState } from "react";
import { COLORS } from "../data/constants";
import { COURSES, COURSE_LIST_META } from "../data/courses";
import { RightSidebar, CalendarWidget } from "../components/UI";

export function CoursesList({ user, onOpenCourse }) {
  return (
    <div style={{ padding: "28px 28px 40px" }}>
      {/* Banner */}
      <div style={{ background: "linear-gradient(135deg,#0f3060 0%,#1a4f8a 50%,#1d5fa0 100%)", borderRadius: 18, padding: "22px 32px", display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24, boxShadow: "0 8px 32px rgba(26,79,138,.3)" }}>
        <div>
          <h2 style={{ fontFamily: "serif", fontSize: 20, fontWeight: 700, color: "#fff", marginBottom: 4 }}>Your Enrolled Courses</h2>
          <p style={{ color: "rgba(255,255,255,.65)", fontSize: 14 }}>2nd Semester · S.Y. 2025–2026 · 6 courses enrolled</p>
        </div>
        <div style={{ background: "rgba(255,255,255,.1)", border: "1px solid rgba(255,255,255,.2)", borderRadius: 12, padding: "12px 20px", textAlign: "center" }}>
          <div style={{ fontFamily: "serif", fontSize: 22, fontWeight: 700, color: "#fff" }}>3</div>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,.55)" }}>Pending Tasks</div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: 20 }}>
        {/* Course list */}
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
            <span style={{ fontSize: 15, fontWeight: 700, color: COLORS.navyDark }}>Course List</span>
            <span style={{ fontSize: 13, color: COLORS.muted }}>Click any course to open</span>
          </div>
          {COURSE_LIST_META.map(c => (
            <div key={c.key} onClick={() => onOpenCourse(c.key)}
              style={{ background: "#fff", border: `1px solid ${COLORS.border}`, borderRadius: 14, display: "flex", alignItems: "center", overflow: "hidden", cursor: "pointer", marginBottom: 12, boxShadow: "0 2px 8px rgba(0,0,0,.04)", transition: "box-shadow .2s,transform .15s" }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 6px 24px rgba(26,79,138,.12)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,.04)"; e.currentTarget.style.transform = "none"; }}>
              <div style={{ width: 6, alignSelf: "stretch", background: c.color, flexShrink: 0 }} />
              <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "18px 20px", flex: 1 }}>
                <div style={{ width: 52, height: 52, borderRadius: 12, background: c.iconBg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>{c.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 16, fontWeight: 700, color: COLORS.text, marginBottom: 3 }}>{c.name}</div>
                  <div style={{ fontSize: 13, color: COLORS.muted }}>{c.code}</div>
                  <div style={{ display: "flex", gap: 10, marginTop: 8, flexWrap: "wrap" }}>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 12, padding: "3px 10px", borderRadius: 20, background: "rgba(26,79,138,.08)", color: COLORS.navy, fontWeight: 500 }}>📅 {c.days}</span>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 12, padding: "3px 10px", borderRadius: 20, background: "rgba(78,203,113,.1)", color: "#16a34a", fontWeight: 500 }}>✔ Active</span>
                  </div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8, flexShrink: 0 }}>
                  {c.pending
                    ? <span style={{ background: "rgba(192,40,42,.1)", color: COLORS.accent, fontSize: 12, fontWeight: 600, padding: "4px 12px", borderRadius: 20 }}>{c.pending}</span>
                    : <span style={{ fontSize: 12, color: COLORS.muted }}>No pending</span>}
                  <div>
                    <div style={{ fontSize: 11, color: COLORS.muted, textAlign: "right", marginBottom: 3 }}>Prelim {c.progress}%</div>
                    <div style={{ width: 120, height: 4, background: COLORS.border, borderRadius: 4, overflow: "hidden" }}>
                      <div style={{ width: `${c.progress}%`, height: "100%", borderRadius: 4, background: `linear-gradient(90deg,${COLORS.navy},#2563ad)` }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <RightSidebar user={user} />
      </div>
    </div>
  );
}

export function CourseDetail({ courseKey, onBack, setPage }) {
  const [openPeriods, setOpenPeriods] = useState({ 0: true });
  const c = COURSES[courseKey];
  if (!c) return null;
  const togglePeriod = i => setOpenPeriods(p => ({ ...p, [i]: !p[i] }));

  return (
    <div style={{ padding: "28px 28px 40px" }}>
      {/* Header */}
      <div style={{ borderRadius: 18, padding: "28px 32px", marginBottom: 24, position: "relative", overflow: "hidden", boxShadow: "0 8px 32px rgba(26,79,138,.3)", background: `linear-gradient(135deg,${COLORS.navyDark} 0%,${c.color}cc 100%)` }}>
        <div style={{ position: "absolute", right: -60, top: -60, width: 300, height: 300, borderRadius: "50%", background: "rgba(255,255,255,.05)" }} />
        <div style={{ position: "relative", zIndex: 1, display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 20 }}>
          <div>
            <div onClick={onBack} style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "rgba(255,255,255,.6)", fontSize: 13, cursor: "pointer", marginBottom: 14 }}>← Back to Courses</div>
            <div style={{ fontFamily: "serif", fontSize: 28, fontWeight: 700, color: "#fff", marginBottom: 6 }}>{c.title}</div>
            <div style={{ color: "rgba(255,255,255,.65)", fontSize: 14, display: "flex", gap: 16, flexWrap: "wrap" }}>
              <span>📋 {c.code}</span><span>🕐 {c.time}</span><span>👤 {c.instructor}</span>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0, paddingTop: 40 }}>
            <button style={{ background: "rgba(255,255,255,.15)", border: "1px solid rgba(255,255,255,.25)", borderRadius: 10, padding: "10px 18px", color: "#fff", fontSize: 13, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>📊 Students Grade Report</button>
            <div onClick={() => setPage("chat")} style={{ width: 40, height: 40, background: "rgba(255,255,255,.15)", border: "1px solid rgba(255,255,255,.25)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 17, cursor: "pointer", position: "relative" }}>
              💬
              <span style={{ position: "absolute", top: -5, right: -5, background: COLORS.accent, color: "#fff", fontSize: 10, fontWeight: 700, width: 18, height: 18, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", border: "2px solid transparent" }}>1</span>
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: 20 }}>
        {/* Periods */}
        <div>
          {c.periods.map((p, i) => (
            <div key={i} style={{ marginBottom: 14, border: `1px solid ${COLORS.border}`, borderRadius: 16, background: "#fff", overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,.04)" }}>
              <div onClick={() => togglePeriod(i)} style={{ padding: "18px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: p.dot, flexShrink: 0 }} />
                  <span style={{ fontSize: 16, fontWeight: 700, color: COLORS.navyDark }}>{p.name}</span>
                  {p.tasks.length > 0 && <span style={{ fontSize: 12, color: COLORS.muted, background: COLORS.bg, padding: "3px 10px", borderRadius: 20, border: `1px solid ${COLORS.border}` }}>{p.tasks.length} task{p.tasks.length > 1 ? "s" : ""}</span>}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <button style={{ background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "7px 16px", fontSize: 13, fontWeight: 600, color: COLORS.navy, cursor: "pointer" }} onClick={e => e.stopPropagation()}>+ Add</button>
                  <span style={{ color: COLORS.muted, fontSize: 14, transition: "transform .2s", transform: openPeriods[i] ? "rotate(180deg)" : "none" }}>▼</span>
                </div>
              </div>
              {openPeriods[i] && (
                <div style={{ borderTop: `1px solid ${COLORS.border}` }}>
                  {p.tasks.length === 0
                    ? <div style={{ padding: 28, textAlign: "center", color: COLORS.muted, fontSize: 14 }}><span style={{ fontSize: 30, display: "block", marginBottom: 8 }}>📋</span>No activities yet for this period.</div>
                    : p.tasks.map((t, j) => (
                      <div key={j} style={{ display: "flex", alignItems: "center", gap: 16, padding: "16px 24px", borderBottom: j < p.tasks.length - 1 ? `1px solid ${COLORS.border}` : "none", cursor: "pointer" }}>
                        <div style={{ width: 34, height: 34, borderRadius: 9, background: t.ib, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, flexShrink: 0 }}>{t.icon}</div>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: 14, fontWeight: 600, color: COLORS.text, marginBottom: 4 }}>{t.name}</div>
                          <div style={{ fontSize: 12, color: COLORS.muted }}>📅 Due: {t.due}</div>
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6, flexShrink: 0 }}>
                          <span style={{ fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 20, background: t.tc, color: t.tt }}>{t.type}</span>
                          <span style={{ fontSize: 13, fontWeight: 700, color: COLORS.navyDark }}>{t.score || <span style={{ color: COLORS.muted, fontWeight: 400, fontSize: 12 }}>Not yet graded</span>}</span>
                        </div>
                      </div>
                    ))
                  }
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Right col */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ background: "#fff", border: `1px solid ${COLORS.border}`, borderRadius: 16, overflow: "hidden", boxShadow: "0 2px 12px rgba(0,0,0,.04)" }}>
            <div style={{ height: 64, background: `linear-gradient(135deg,${COLORS.navyDark},${c.color})` }} />
            <div style={{ padding: "0 20px 20px", textAlign: "center" }}>
              <div style={{ marginTop: -28, marginBottom: 10, display: "flex", justifyContent: "center" }}>
                <div style={{ width: 56, height: 56, borderRadius: "50%", background: `linear-gradient(135deg,${COLORS.navy},${c.color})`, border: "3px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 18, fontWeight: 800, boxShadow: "0 4px 12px rgba(0,0,0,.15)" }}>MC</div>
              </div>
              <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.text, marginBottom: 3 }}>Mico Angelo M. Carillanes</div>
              <div style={{ fontSize: 12, color: COLORS.muted }}>BSIT — 3rd Year</div>
              <div style={{ display: "flex", justifyContent: "center", gap: 20, marginTop: 14, paddingTop: 14, borderTop: `1px solid ${COLORS.border}` }}>
                {[[c.grade,"Grade"],[c.tasks,"Tasks"],[c.pending,"Pending"]].map(([n, l]) => (
                  <div key={l} style={{ textAlign: "center" }}>
                    <div style={{ fontFamily: "serif", fontSize: 18, fontWeight: 700, color: COLORS.navy }}>{n}</div>
                    <div style={{ fontSize: 11, color: COLORS.muted }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <CalendarWidget />
        </div>
      </div>
    </div>
  );
}
