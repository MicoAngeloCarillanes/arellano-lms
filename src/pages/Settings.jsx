import { useState } from "react";
import { COLORS } from "../data/constants";

export default function Settings({ user }) {
  const [tab, setTab]     = useState("profile");
  const [saved, setSaved] = useState(false);
  const [form, setForm]   = useState({
    firstName: "Mico Angelo", lastName: "Carillanes",
    email: "m.carillanes@au.edu.ph", phone: "+63 912 345 6789",
    studentId: "2021-00124", yearSection: "BSIT 3-A",
    bio: "3rd Year BSIT student at Jose Abad Santos College, Arellano University.",
  });

  const save = () => { setSaved(true); setTimeout(() => setSaved(false), 2500); };

  const TABS = [
    { key: "profile",       label: "👤 Profile" },
    { key: "account",       label: "🔒 Account & Security" },
    { key: "notifications", label: "🔔 Notifications" },
    { key: "privacy",       label: "🛡 Privacy" },
  ];

  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "28px 32px", display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Tab bar */}
      <div style={{ display: "flex", gap: 4, background: "#fff", border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: 6, width: "fit-content" }}>
        {TABS.map(t => (
          <div key={t.key} onClick={() => setTab(t.key)} style={{ padding: "8px 20px", borderRadius: 7, fontSize: 13, fontWeight: tab === t.key ? 600 : 500, color: tab === t.key ? "#fff" : COLORS.muted, background: tab === t.key ? COLORS.navy : "transparent", cursor: "pointer", whiteSpace: "nowrap" }}>{t.label}</div>
        ))}
      </div>

      {/* Profile */}
      {tab === "profile" && (
        <div style={{ background: "#fff", border: `1px solid ${COLORS.border}`, borderRadius: 12, overflow: "hidden" }}>
          <div style={{ padding: "18px 24px", borderBottom: `1px solid ${COLORS.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h3 style={{ fontSize: 15, fontWeight: 700 }}>👤 Personal Information</h3>
            {saved && <span style={{ background: "#dcfce7", color: "#15803d", fontSize: 12, fontWeight: 600, padding: "4px 12px", borderRadius: 20 }}>✓ Changes saved!</span>}
          </div>
          <div style={{ padding: 24 }}>
            {/* Avatar row */}
            <div style={{ display: "flex", alignItems: "center", gap: 24, paddingBottom: 24, borderBottom: `1px solid ${COLORS.border}`, marginBottom: 24 }}>
              <div style={{ width: 90, height: 90, borderRadius: "50%", background: COLORS.navy, color: "#fff", fontSize: 28, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", border: `3px solid ${COLORS.border}`, position: "relative", flexShrink: 0 }}>
                MC
                <div style={{ position: "absolute", bottom: 2, right: 2, width: 26, height: 26, borderRadius: "50%", background: "#f0a500", border: "2px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, cursor: "pointer" }}>✏️</div>
              </div>
              <div>
                <h4 style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>{form.firstName} {form.lastName}</h4>
                <p style={{ fontSize: 12, color: COLORS.muted, marginBottom: 12 }}>BSIT 3rd Year · Student ID: {form.studentId}</p>
                <div style={{ display: "flex", gap: 10 }}>
                  <button style={{ padding: "7px 16px", borderRadius: 7, fontSize: 13, fontWeight: 600, cursor: "pointer", background: COLORS.navy, color: "#fff", border: "none" }}>Upload Photo</button>
                  <button style={{ padding: "7px 16px", borderRadius: 7, fontSize: 13, fontWeight: 600, cursor: "pointer", background: "transparent", color: COLORS.text, border: `1px solid ${COLORS.border}` }}>Remove</button>
                </div>
              </div>
            </div>

            {/* Fields */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px 20px" }}>
              {[["First Name","firstName"],["Last Name","lastName"],["Email Address","email"],["Phone Number","phone"],["Student ID","studentId"],["Year & Section","yearSection"]].map(([label, key]) => (
                <div key={key} style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                  <label style={{ fontSize: 11, fontWeight: 700, color: COLORS.muted, textTransform: "uppercase", letterSpacing: ".07em" }}>{label}</label>
                  <input value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} style={{ border: `1.5px solid ${COLORS.border}`, borderRadius: 8, padding: "9px 13px", fontSize: 13, fontFamily: "inherit", color: COLORS.text, background: COLORS.bg, outline: "none" }} />
                </div>
              ))}
              <div style={{ gridColumn: "span 2", display: "flex", flexDirection: "column", gap: 5 }}>
                <label style={{ fontSize: 11, fontWeight: 700, color: COLORS.muted, textTransform: "uppercase", letterSpacing: ".07em" }}>Bio</label>
                <textarea value={form.bio} onChange={e => setForm(f => ({ ...f, bio: e.target.value }))} style={{ border: `1.5px solid ${COLORS.border}`, borderRadius: 8, padding: "9px 13px", fontSize: 13, fontFamily: "inherit", color: COLORS.text, background: COLORS.bg, outline: "none", minHeight: 80, resize: "vertical" }} />
              </div>
            </div>
            <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
              <button onClick={save} style={{ background: COLORS.navy, color: "#fff", border: "none", borderRadius: 8, padding: "10px 24px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Save Changes</button>
              <button style={{ background: "transparent", border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "10px 24px", fontSize: 13, fontWeight: 600, cursor: "pointer", color: COLORS.text }}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Account */}
      {tab === "account" && (
        <div style={{ background: "#fff", border: `1px solid ${COLORS.border}`, borderRadius: 12, overflow: "hidden" }}>
          <div style={{ padding: "18px 24px", borderBottom: `1px solid ${COLORS.border}` }}>
            <h3 style={{ fontSize: 15, fontWeight: 700 }}>🔒 Change Password</h3>
          </div>
          <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 16, maxWidth: 480 }}>
            {["Current Password","New Password","Confirm New Password"].map(l => (
              <div key={l} style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                <label style={{ fontSize: 11, fontWeight: 700, color: COLORS.muted, textTransform: "uppercase", letterSpacing: ".07em" }}>{l}</label>
                <input type="password" style={{ border: `1.5px solid ${COLORS.border}`, borderRadius: 8, padding: "9px 13px", fontSize: 13, fontFamily: "inherit", background: COLORS.bg, outline: "none" }} />
              </div>
            ))}
            <button style={{ background: COLORS.navy, color: "#fff", border: "none", borderRadius: 8, padding: "10px 24px", fontSize: 13, fontWeight: 600, cursor: "pointer", width: "fit-content" }}>Update Password</button>
          </div>
        </div>
      )}

      {/* Notifications */}
      {tab === "notifications" && (
        <div style={{ background: "#fff", border: `1px solid ${COLORS.border}`, borderRadius: 12, overflow: "hidden" }}>
          <div style={{ padding: "18px 24px", borderBottom: `1px solid ${COLORS.border}` }}>
            <h3 style={{ fontSize: 15, fontWeight: 700 }}>🔔 Notification Preferences</h3>
          </div>
          <div style={{ padding: 24 }}>
            {[
              ["Assignment Deadlines","Get notified 24 hours before due dates", true],
              ["New Announcements","Receive alerts for new school announcements", true],
              ["Grade Updates","When instructor posts your grade", true],
              ["Chat Messages","Receive notifications for new messages", false],
              ["Exam Reminders","Reminder 1 hour before exams", true],
            ].map(([title, desc, def]) => {
              const [on, setOn] = useState(def);
              return (
                <div key={title} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 0", borderBottom: `1px solid ${COLORS.border}` }}>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: COLORS.text, marginBottom: 2 }}>{title}</div>
                    <div style={{ fontSize: 12, color: COLORS.muted }}>{desc}</div>
                  </div>
                  <div onClick={() => setOn(!on)} style={{ width: 44, height: 24, borderRadius: 99, background: on ? COLORS.navy : COLORS.border, cursor: "pointer", position: "relative", transition: "background .2s" }}>
                    <div style={{ width: 18, height: 18, borderRadius: "50%", background: "#fff", position: "absolute", top: 3, left: on ? 23 : 3, transition: "left .2s" }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Privacy */}
      {tab === "privacy" && (
        <div style={{ background: "#fff", border: `1px solid ${COLORS.border}`, borderRadius: 12, overflow: "hidden" }}>
          <div style={{ padding: "18px 24px", borderBottom: `1px solid ${COLORS.border}` }}>
            <h3 style={{ fontSize: 15, fontWeight: 700 }}>🛡 Privacy Settings</h3>
          </div>
          <div style={{ padding: 24 }}>
            {[
              ["Profile Visibility","Who can see your profile","Everyone"],
              ["Online Status","Show when you're online","Contacts Only"],
              ["Activity Status","Show your last active time","Off"],
            ].map(([title, desc, val]) => (
              <div key={title} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 0", borderBottom: `1px solid ${COLORS.border}` }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 2 }}>{title}</div>
                  <div style={{ fontSize: 12, color: COLORS.muted }}>{desc}</div>
                </div>
                <select defaultValue={val} style={{ border: `1px solid ${COLORS.border}`, borderRadius: 7, padding: "6px 12px", fontSize: 13, fontFamily: "inherit", background: COLORS.bg, outline: "none", cursor: "pointer" }}>
                  <option>Everyone</option>
                  <option>Contacts Only</option>
                  <option>Off</option>
                </select>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
