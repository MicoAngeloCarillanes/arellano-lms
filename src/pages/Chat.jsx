import { useState, useRef, useEffect } from "react";
import { COLORS } from "../data/constants";
import { CHAT_CONVERSATIONS } from "../data/appData";
import { Avatar } from "../components/UI";

export default function Chat() {
  const [activeConvo, setActiveConvo] = useState(null);
  const [input, setInput]             = useState("");
  const [convos, setConvos]           = useState(CHAT_CONVERSATIONS);
  const messagesEndRef                = useRef(null);

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [activeConvo, convos]);

  const sendMessage = () => {
    if (!input.trim() || !activeConvo) return;
    const msg = { from: "me", text: input.trim(), time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) };
    setConvos(cs => cs.map(c => c.id === activeConvo ? { ...c, messages: [...c.messages, msg], preview: msg.text } : c));
    setInput("");
  };

  const active = convos.find(c => c.id === activeConvo);

  return (
    <div style={{ display: "flex", flex: 1, height: "calc(100vh - 64px)", overflow: "hidden" }}>
      {/* Conversation List */}
      <div style={{ width: 320, borderRight: `1px solid ${COLORS.border}`, background: "#fff", display: "flex", flexDirection: "column", flexShrink: 0 }}>
        <div style={{ padding: "20px 24px 16px", borderBottom: `1px solid ${COLORS.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2 style={{ fontSize: 16, fontWeight: 700 }}>Messages</h2>
          <button style={{ background: COLORS.navy, color: "#fff", border: "none", borderRadius: 8, padding: "6px 14px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>+ New</button>
        </div>

        <div style={{ padding: "12px 16px", borderBottom: `1px solid ${COLORS.border}` }}>
          <div style={{ position: "relative" }}>
            <span style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: COLORS.muted, fontSize: 14 }}>🔍</span>
            <input placeholder="Search conversations…" style={{ width: "100%", background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "8px 12px 8px 34px", fontSize: 13, outline: "none", fontFamily: "inherit" }} />
          </div>
        </div>

        <div style={{ flex: 1, overflowY: "auto" }}>
          {convos.map(c => (
            <div key={c.id}
              onClick={() => { setActiveConvo(c.id); setConvos(cs => cs.map(x => x.id === c.id ? { ...x, unread: 0 } : x)); }}
              style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", cursor: "pointer", borderBottom: `1px solid ${COLORS.border}`, background: activeConvo === c.id ? "#eef2ff" : "transparent", transition: "background .15s" }}>
              <div style={{ position: "relative" }}>
                <Avatar initials={c.initials} color={c.color} size={44} />
                {c.online && <div style={{ width: 10, height: 10, background: "#48bb78", borderRadius: "50%", border: "2px solid #fff", position: "absolute", bottom: 1, right: 1 }} />}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 6 }}>
                  <span style={{ fontSize: 14, fontWeight: 600, color: COLORS.text }}>{c.name}</span>
                  <span style={{ fontSize: 11, color: COLORS.muted, flexShrink: 0 }}>{c.time}</span>
                </div>
                <div style={{ fontSize: 12, color: c.unread ? COLORS.text : COLORS.muted, fontWeight: c.unread ? 500 : 400, marginTop: 2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.preview}</div>
              </div>
              {c.unread > 0 && <div style={{ width: 18, height: 18, borderRadius: "50%", background: COLORS.navy, color: "#fff", fontSize: 10, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{c.unread}</div>}
            </div>
          ))}
        </div>
      </div>

      {/* Chat Window */}
      {active ? (
        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          {/* Chat header */}
          <div style={{ padding: "14px 24px", borderBottom: `1px solid ${COLORS.border}`, background: "#fff", display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ position: "relative" }}>
              <Avatar initials={active.initials} color={active.color} size={40} />
              {active.online && <div style={{ width: 10, height: 10, background: "#48bb78", borderRadius: "50%", border: "2px solid #fff", position: "absolute", bottom: 0, right: 0 }} />}
            </div>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, color: COLORS.text }}>{active.name}</div>
              <div style={{ fontSize: 12, color: active.online ? "#48bb78" : COLORS.muted }}>{active.online ? "Online" : "Offline"}</div>
            </div>
            <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
              {["📞","📹","⋯"].map(b => <button key={b} style={{ width: 34, height: 34, borderRadius: "50%", border: `1px solid ${COLORS.border}`, background: COLORS.bg, fontSize: 15, cursor: "pointer" }}>{b}</button>)}
            </div>
          </div>

          {/* Messages */}
          <div style={{ flex: 1, overflowY: "auto", padding: "24px", display: "flex", flexDirection: "column", gap: 12, background: COLORS.bg }}>
            {active.messages.map((msg, i) => (
              <div key={i} style={{ display: "flex", justifyContent: msg.from === "me" ? "flex-end" : "flex-start", gap: 8, alignItems: "flex-end" }}>
                {msg.from === "them" && <Avatar initials={active.initials} color={active.color} size={28} />}
                <div>
                  <div style={{ maxWidth: 340, padding: "11px 16px", borderRadius: msg.from === "me" ? "18px 18px 4px 18px" : "18px 18px 18px 4px", background: msg.from === "me" ? COLORS.navy : "#fff", color: msg.from === "me" ? "#fff" : COLORS.text, fontSize: 14, lineHeight: 1.5, boxShadow: "0 2px 8px rgba(0,0,0,.08)" }}>{msg.text}</div>
                  <div style={{ fontSize: 11, color: COLORS.muted, marginTop: 4, textAlign: msg.from === "me" ? "right" : "left" }}>{msg.time}</div>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div style={{ padding: "16px 24px", borderTop: `1px solid ${COLORS.border}`, background: "#fff", display: "flex", gap: 12, alignItems: "center" }}>
            <button style={{ width: 36, height: 36, borderRadius: "50%", border: `1px solid ${COLORS.border}`, background: COLORS.bg, fontSize: 16, cursor: "pointer" }}>📎</button>
            <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && sendMessage()} placeholder="Type a message…" style={{ flex: 1, background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 24, padding: "10px 18px", fontSize: 14, outline: "none", fontFamily: "inherit" }} />
            <button onClick={sendMessage} style={{ width: 40, height: 40, borderRadius: "50%", background: COLORS.navy, border: "none", color: "#fff", fontSize: 16, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>➤</button>
          </div>
        </div>
      ) : (
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 16, color: COLORS.muted }}>
          <span style={{ fontSize: 64 }}>💬</span>
          <h3 style={{ fontSize: 20, fontWeight: 700, color: COLORS.text }}>Select a Conversation</h3>
          <p style={{ fontSize: 14 }}>Choose a message from the left to start chatting</p>
        </div>
      )}
    </div>
  );
}
