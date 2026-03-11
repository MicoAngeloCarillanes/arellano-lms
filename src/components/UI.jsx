import { COLORS } from "../data/constants";

export function Avatar({ initials, color = COLORS.navy, size = 34, style = {} }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%", background: color,
      color: "#fff", fontSize: size * 0.35, fontWeight: 700,
      display: "flex", alignItems: "center", justifyContent: "center",
      flexShrink: 0, ...style,
    }}>
      {initials}
    </div>
  );
}

export function CalendarWidget() {
  const days = [24,25,26,27,28,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31];
  const hasEvent = new Set([3,4,6,10,13,19,21,25]);
  const other = new Set([24,25,26,27,28]);
  return (
    <div style={{ background: "#fff", border: `1px solid ${COLORS.border}`, borderRadius: 16, overflow: "hidden", boxShadow: "0 2px 12px rgba(0,0,0,.04)" }}>
      <div style={{ padding: "16px 20px", borderBottom: `1px solid ${COLORS.border}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: 14, fontWeight: 700, color: COLORS.navy }}>📅 March 2026</span>
        <div style={{ display: "flex", gap: 4 }}>
          {["‹","›"].map(b => (
            <button key={b} style={{ width: 28, height: 28, border: `1px solid ${COLORS.border}`, borderRadius: 6, background: COLORS.bg, cursor: "pointer", fontSize: 13, color: COLORS.muted }}>{b}</button>
          ))}
        </div>
      </div>
      <div style={{ padding: "14px 16px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", marginBottom: 6 }}>
          {["Mo","Tu","We","Th","Fr","Sa","Su"].map(d => (
            <span key={d} style={{ textAlign: "center", fontSize: 10, fontWeight: 700, color: COLORS.muted, textTransform: "uppercase", padding: "4px 0" }}>{d}</span>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 2 }}>
          {days.map((d, i) => {
            const isOther = i < 5 && other.has(d);
            const isToday = d === 5 && !isOther;
            const hasEv = hasEvent.has(d) && !isOther && !isToday;
            return (
              <div key={i} style={{
                aspectRatio: 1, display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 12, borderRadius: 7, cursor: "pointer", position: "relative",
                color: isOther ? "#c5cdd9" : isToday ? "#fff" : COLORS.muted,
                background: isToday ? COLORS.navy : "transparent",
                fontWeight: isToday ? 700 : 500,
              }}>
                {d}
                {hasEv && <span style={{ position: "absolute", bottom: 3, width: 4, height: 4, background: COLORS.accent, borderRadius: "50%" }} />}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function TimelineWidget() {
  const items = [
    { d: 6, m: "Mar", title: "Online Quiz — ITC-129", sub: "2:00 PM · Synchronous" },
    { d: 10, m: "Mar", title: "Assignment — DCIT-26", sub: "11:59 PM deadline" },
    { d: 13, m: "Mar", title: "Midterm Examination", sub: "All subjects · Week 9" },
  ];
  return (
    <div style={{ background: "#fff", border: `1px solid ${COLORS.border}`, borderRadius: 16, boxShadow: "0 2px 12px rgba(0,0,0,.04)" }}>
      <div style={{ padding: "16px 20px", borderBottom: `1px solid ${COLORS.border}`, display: "flex", justifyContent: "space-between" }}>
        <span style={{ fontSize: 14, fontWeight: 700, color: COLORS.navy }}>🗓 Timeline</span>
        <span style={{ fontSize: 12, color: "#2563ad", cursor: "pointer", fontWeight: 600 }}>View all →</span>
      </div>
      {items.map((it, i) => (
        <div key={i} style={{ display: "flex", gap: 14, padding: "12px 20px", borderBottom: i < items.length - 1 ? `1px solid ${COLORS.border}` : "none", cursor: "pointer" }}>
          <div style={{ background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "6px 10px", textAlign: "center", minWidth: 44 }}>
            <div style={{ fontFamily: "serif", fontSize: 18, fontWeight: 700, color: COLORS.navy, lineHeight: 1 }}>{it.d}</div>
            <div style={{ fontSize: 10, color: COLORS.muted, textTransform: "uppercase", fontWeight: 600, marginTop: 2 }}>{it.m}</div>
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.text, marginBottom: 3 }}>{it.title}</div>
            <div style={{ fontSize: 12, color: COLORS.muted }}>{it.sub}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function ProfileCard({ user }) {
  return (
    <div style={{ background: "#fff", border: `1px solid ${COLORS.border}`, borderRadius: 16, overflow: "hidden", boxShadow: "0 2px 12px rgba(0,0,0,.04)" }}>
      <div style={{ height: 64, background: `linear-gradient(135deg,${COLORS.navyDark},${COLORS.navy})` }} />
      <div style={{ padding: "0 20px 20px", textAlign: "center" }}>
        <div style={{ marginTop: -28, marginBottom: 10, display: "flex", justifyContent: "center" }}>
          <div style={{ width: 56, height: 56, borderRadius: "50%", background: `linear-gradient(135deg,${COLORS.navy},#2563ad)`, border: "3px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 18, fontWeight: 800, boxShadow: "0 4px 12px rgba(0,0,0,.15)" }}>
            {user.initials}
          </div>
        </div>
        <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.text, marginBottom: 3 }}>{user.name}</div>
        <div style={{ fontSize: 12, color: COLORS.muted }}>BSIT — 3rd Year · Jose Abad Santos College</div>
        <div style={{ display: "flex", justifyContent: "center", gap: 20, marginTop: 14, paddingTop: 14, borderTop: `1px solid ${COLORS.border}` }}>
          {[["6","Courses"],["88%","Avg. Grade"],["3","Pending"]].map(([n, l]) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "serif", fontSize: 18, fontWeight: 700, color: COLORS.navy }}>{n}</div>
              <div style={{ fontSize: 11, color: COLORS.muted }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function RightSidebar({ user }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <ProfileCard user={user} />
      <CalendarWidget />
      <TimelineWidget />
    </div>
  );
}

export function Topbar({ title, crumb, user }) {
  return (
    <header style={{ height: 64, background: "#fff", borderBottom: `1px solid ${COLORS.border}`, padding: "0 28px", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 100, boxShadow: "0 1px 12px rgba(0,0,0,.06)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <span style={{ fontFamily: "serif", fontSize: 22, fontWeight: 700, color: COLORS.navyDark }}>{title}</span>
        <span style={{ fontSize: 13, color: COLORS.muted }}>{crumb}</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: "8px 14px", display: "flex", alignItems: "center", gap: 8, width: 220 }}>
          <span style={{ color: COLORS.muted, fontSize: 14 }}>🔍</span>
          <input placeholder="Search courses, topics…" style={{ background: "none", border: "none", outline: "none", fontSize: 14, color: COLORS.text, width: "100%" }} />
        </div>
        <div style={{ width: 38, height: 38, background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", position: "relative" }}>
          🔔
          <span style={{ position: "absolute", top: 5, right: 5, width: 8, height: 8, background: COLORS.accent, borderRadius: "50%", border: "2px solid #fff" }} />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "6px 12px 6px 6px", background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 40, cursor: "pointer" }}>
          <Avatar initials={user.initials} size={30} />
          <span style={{ fontSize: 13, fontWeight: 600, color: COLORS.text }}>{user.shortName}</span>
        </div>
      </div>
    </header>
  );
}

export function Sidebar({ page, setPage, onLogout, isAdmin }) {
  const navItems = isAdmin
    ? [
        { icon: "⊞", label: "Dashboard", key: "dashboard" },
        { icon: "📚", label: "Courses", key: "courses" },
        { icon: "👥", label: "Create Accounts", key: "admin" },
        { icon: "📋", label: "Activity Manager", key: "activities" },
        { icon: "💬", label: "Chats", key: "chat", badge: 2 },
        { icon: "⚙", label: "Settings", key: "settings" },
      ]
    : [
        { icon: "⊞", label: "Dashboard", key: "dashboard" },
        { icon: "📚", label: "Courses", key: "courses" },
        { icon: "💬", label: "Chats", key: "chat", badge: 2 },
        { icon: "⚙", label: "Settings", key: "settings" },
      ];

  const contacts = [
    { initials: "MC", color: "rgba(37,99,173,.4)", name: "Mico Angelo M. Carillanes" },
    { initials: "A",  color: "rgba(192,40,42,.3)",  name: "Ana Reyes" },
    { initials: "A",  color: "rgba(255,255,255,.1)", name: "Alex Santos" },
    { initials: "A",  color: "rgba(78,203,113,.2)",  name: "Andrea Cruz" },
  ];

  return (
    <aside style={{ width: 260, background: COLORS.navyDark, display: "flex", flexDirection: "column", position: "fixed", top: 0, left: 0, bottom: 0, zIndex: 200, boxShadow: "4px 0 24px rgba(0,0,0,.15)" }}>
      {/* Logo */}
      <div style={{ padding: "24px 20px 20px", borderBottom: "1px solid rgba(255,255,255,.08)", display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ width: 44, height: 44, borderRadius: "50%", background: "linear-gradient(135deg,#f5c942,#e07b1a)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>🏛️</div>
        <div>
          <div style={{ fontFamily: "serif", fontSize: 15, fontWeight: 700, color: "#fff", lineHeight: 1.2 }}>Arellano<br />University</div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,.45)" }}>Jose Abad Santos College</div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: "20px 12px", overflowY: "auto" }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: "rgba(255,255,255,.3)", letterSpacing: "1.5px", textTransform: "uppercase", padding: "0 10px", marginBottom: 6 }}>Menu</div>
        {navItems.map(item => (
          <div key={item.key} onClick={() => setPage(item.key)} style={{
            display: "flex", alignItems: "center", gap: 12, padding: "11px 12px", borderRadius: 10,
            color: page === item.key ? "#fff" : "rgba(255,255,255,.55)",
            fontSize: 14, fontWeight: page === item.key ? 600 : 500, cursor: "pointer", marginBottom: 2,
            background: page === item.key ? "rgba(255,255,255,.12)" : "transparent", position: "relative",
            borderLeft: page === item.key ? "3px solid #e03535" : "3px solid transparent", transition: "all .15s",
          }}>
            <span style={{ fontSize: 17, width: 22, textAlign: "center" }}>{item.icon}</span>
            {item.label}
            {item.badge && <span style={{ marginLeft: "auto", background: COLORS.accent, color: "#fff", fontSize: 11, fontWeight: 700, padding: "2px 7px", borderRadius: 20 }}>{item.badge}</span>}
          </div>
        ))}

        <div style={{ fontSize: 10, fontWeight: 700, color: "rgba(255,255,255,.3)", letterSpacing: "1.5px", textTransform: "uppercase", padding: "0 10px", margin: "16px 0 6px" }}>Contacts</div>
        {contacts.map((c, i) => (
          <div key={i} onClick={() => setPage("chat")} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 10px", borderRadius: 8, cursor: "pointer" }}>
            <div style={{ width: 30, height: 30, borderRadius: "50%", background: c.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: "rgba(255,255,255,.8)", flexShrink: 0 }}>{c.initials}</div>
            <span style={{ fontSize: 13, color: "rgba(255,255,255,.6)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.name}</span>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div style={{ padding: "16px 12px", borderTop: "1px solid rgba(255,255,255,.08)" }}>
        {[["🔒","Data Privacy"],["🛠","Technical Support"]].map(([icon, label]) => (
          <div key={label} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 12px", borderRadius: 8, cursor: "pointer", color: "rgba(255,255,255,.4)", fontSize: 13 }}>{icon} {label}</div>
        ))}
        <div onClick={onLogout} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 12px", borderRadius: 8, cursor: "pointer", color: "#fca5a5", fontSize: 13 }}>↩ Logout</div>
      </div>
    </aside>
  );
}
