import { useState, useEffect } from "react";
import { COLORS } from "../data/constants";
import { EXAM_QUESTIONS } from "../data/appData";

export default function Exam({ onBack }) {
  const [current, setCurrent]     = useState(0);
  const [answers, setAnswers]     = useState({});
  const [flagged, setFlagged]     = useState(new Set());
  const [timeLeft, setTimeLeft]   = useState(3600);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (submitted) return;
    const t = setInterval(() => setTimeLeft(tl => tl > 0 ? tl - 1 : 0), 1000);
    return () => clearInterval(t);
  }, [submitted]);

  const fmt = s => `${String(Math.floor(s / 3600)).padStart(2,"0")}:${String(Math.floor((s % 3600) / 60)).padStart(2,"0")}:${String(s % 60).padStart(2,"0")}`;
  const q        = EXAM_QUESTIONS[current];
  const answered = Object.keys(answers).length;
  const toggleFlag = () => setFlagged(f => { const n = new Set(f); n.has(q.id) ? n.delete(q.id) : n.add(q.id); return n; });

  if (submitted) {
    const score = EXAM_QUESTIONS
      .filter(q => {
        if (q.type === "Multiple Choice") return answers[q.id] === q.correct;
        if (q.type === "True / False")    return answers[q.id] === String(q.tf);
        return answers[q.id]?.length > 5;
      })
      .reduce((s, q) => s + q.pts, 0);
    const total = EXAM_QUESTIONS.reduce((s, q) => s + q.pts, 0);
    return (
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", background: COLORS.bg }}>
        <div style={{ background: "#fff", borderRadius: 20, padding: 48, maxWidth: 480, textAlign: "center", boxShadow: "0 8px 40px rgba(0,0,0,.12)" }}>
          <div style={{ fontSize: 64, marginBottom: 16 }}>🎉</div>
          <h2 style={{ fontSize: 28, fontWeight: 800, color: COLORS.navy, marginBottom: 8 }}>Exam Submitted!</h2>
          <p style={{ color: COLORS.muted, marginBottom: 24 }}>Computer Organization — ITC-129</p>
          <div style={{ background: COLORS.bg, borderRadius: 16, padding: 24, marginBottom: 24 }}>
            <div style={{ fontSize: 48, fontWeight: 800, color: COLORS.navy, fontFamily: "serif" }}>{score}/{total}</div>
            <div style={{ fontSize: 14, color: COLORS.muted, marginTop: 4 }}>Auto-graded score</div>
          </div>
          <button onClick={onBack} style={{ background: COLORS.navy, color: "#fff", border: "none", borderRadius: 10, padding: "12px 32px", fontSize: 14, fontWeight: 700, cursor: "pointer" }}>Back to Course</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
      {/* Hero */}
      <div style={{ background: "linear-gradient(135deg,#1e2d4d 0%,#253660 60%,#1a3a5c 100%)", padding: "22px 32px 20px", flexShrink: 0 }}>
        <div onClick={onBack} style={{ display: "inline-flex", alignItems: "center", gap: 5, color: "rgba(255,255,255,.6)", fontSize: 12, cursor: "pointer", marginBottom: 10 }}>← Back to Course</div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 800, color: "#fff", marginBottom: 6 }}>Prelim Examination — ITC-129</h1>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              {["📋 Computer Organization","📅 March 13, 2026","⏱ 1 Hour","📝 10 Questions"].map(s => (
                <span key={s} style={{ fontSize: 12, color: "rgba(255,255,255,.75)" }}>{s}</span>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ background: "rgba(255,255,255,.1)", border: "1.5px solid rgba(255,255,255,.25)", borderRadius: 10, padding: "10px 20px", textAlign: "center", minWidth: 130 }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: "rgba(255,255,255,.6)", textTransform: "uppercase", letterSpacing: ".08em", marginBottom: 3 }}>Time Left</div>
              <div style={{ fontSize: 26, fontWeight: 800, color: timeLeft < 300 ? "#f87171" : timeLeft < 600 ? "#fbbf24" : "#fff", letterSpacing: ".04em", lineHeight: 1 }}>{fmt(timeLeft)}</div>
            </div>
            <button onClick={() => setSubmitted(true)} style={{ background: "#f0a500", color: "#172240", border: "none", borderRadius: 8, padding: "10px 20px", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>Submit Exam</button>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 14 }}>
          <span style={{ fontSize: 12, color: "rgba(255,255,255,.7)" }}>{answered} / {EXAM_QUESTIONS.length} answered</span>
          <div style={{ width: 140, height: 6, background: "rgba(255,255,255,.2)", borderRadius: 6, overflow: "hidden" }}>
            <div style={{ width: `${(answered / EXAM_QUESTIONS.length) * 100}%`, height: "100%", background: "#f0a500", borderRadius: 6, transition: "width .4s" }} />
          </div>
        </div>
      </div>

      <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
        {/* Question Navigator */}
        <div style={{ width: 240, flexShrink: 0, background: "#fff", borderRight: `1px solid ${COLORS.border}`, display: "flex", flexDirection: "column" }}>
          <div style={{ padding: "16px 18px", borderBottom: `1px solid ${COLORS.border}` }}>
            <h4 style={{ fontSize: 13, fontWeight: 700, marginBottom: 10 }}>Question Navigator</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {[["#1e2d4d","Answered"],["#f59e0b","Flagged"],[COLORS.bg,"Unanswered"],["#dbeafe","Current"]].map(([bg, label]) => (
                <div key={label} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11, color: COLORS.muted }}>
                  <div style={{ width: 14, height: 14, borderRadius: 3, background: bg, border: bg === COLORS.bg ? `1.5px solid ${COLORS.border}` : bg === "#dbeafe" ? "1.5px solid #3b82f6" : "none" }} />
                  {label}
                </div>
              ))}
            </div>
          </div>
          <div style={{ flex: 1, overflowY: "auto", padding: "16px 18px", display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 8, alignContent: "start" }}>
            {EXAM_QUESTIONS.map((ques, i) => {
              const isAnswered = answers[ques.id] !== undefined;
              const isFlagged  = flagged.has(ques.id);
              const isCurrent  = i === current;
              let bg = COLORS.bg, border = COLORS.border, color = COLORS.muted;
              if (isCurrent)       { bg = "#dbeafe"; border = "#3b82f6"; color = "#1d4ed8"; }
              else if (isFlagged)  { bg = "#f59e0b"; border = "#d97706"; color = "#fff"; }
              else if (isAnswered) { bg = COLORS.navy; border = COLORS.navy; color = "#fff"; }
              return (
                <div key={ques.id} onClick={() => setCurrent(i)} style={{ aspectRatio: 1, borderRadius: 6, border: `1.5px solid ${border}`, background: bg, fontSize: 12, fontWeight: 700, color, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
                  {i + 1}
                  {isFlagged && <span style={{ position: "absolute", top: -5, right: -5, fontSize: 9 }}>🚩</span>}
                </div>
              );
            })}
          </div>
          <div style={{ padding: "14px 18px", borderTop: `1px solid ${COLORS.border}`, display: "flex", flexDirection: "column", gap: 8 }}>
            {[["Answered", answered],["Flagged", flagged.size],["Remaining", EXAM_QUESTIONS.length - answered]].map(([l, v]) => (
              <div key={l} style={{ display: "flex", justifyContent: "space-between", fontSize: 12 }}>
                <span style={{ color: COLORS.muted }}>{l}</span>
                <span style={{ fontWeight: 700, color: COLORS.text }}>{v}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Question Area */}
        <div style={{ flex: 1, overflowY: "auto", padding: "28px 32px" }}>
          <div style={{ background: "#fff", border: `1px solid ${COLORS.border}`, borderRadius: 12, overflow: "hidden", maxWidth: 800 }}>
            {/* Q Head */}
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16, padding: "18px 24px", borderBottom: `1px solid ${COLORS.border}`, background: "linear-gradient(to right,#f8faff,#fff)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: COLORS.navy, color: "#fff", fontSize: 13, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center" }}>{current + 1}</div>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: COLORS.muted, textTransform: "uppercase", letterSpacing: ".07em", marginBottom: 2 }}>{q.type}</div>
                  <span style={{ fontSize: 12, fontWeight: 700, color: COLORS.navy, background: "#eef2ff", border: "1px solid #c7d2fe", borderRadius: 99, padding: "3px 10px" }}>{q.pts} {q.pts > 1 ? "pts" : "pt"}</span>
                </div>
              </div>
              <button onClick={toggleFlag} style={{ background: flagged.has(q.id) ? "#fffbeb" : "none", border: `1.5px solid ${flagged.has(q.id) ? "#f59e0b" : COLORS.border}`, borderRadius: 7, padding: "6px 12px", fontSize: 12, fontWeight: 600, color: flagged.has(q.id) ? "#d97706" : COLORS.muted, cursor: "pointer", display: "flex", alignItems: "center", gap: 5 }}>
                🚩 {flagged.has(q.id) ? "Flagged" : "Flag"}
              </button>
            </div>

            {/* Q Text */}
            <div style={{ padding: "22px 24px", fontSize: 15, lineHeight: 1.7, fontWeight: 500, borderBottom: `1px solid ${COLORS.border}` }}>{q.text}</div>

            {/* Answers */}
            <div style={{ padding: "18px 24px" }}>
              {q.type === "Multiple Choice" && (
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {q.options.map((opt, oi) => {
                    const sel = answers[q.id] === oi;
                    return (
                      <div key={oi} onClick={() => setAnswers(a => ({ ...a, [q.id]: oi }))} style={{ display: "flex", alignItems: "flex-start", gap: 14, padding: "14px 18px", borderRadius: 9, border: `1.5px solid ${sel ? COLORS.navy : COLORS.border}`, cursor: "pointer", background: sel ? "#eef2ff" : COLORS.bg, transition: "all .18s" }}>
                        <div style={{ width: 28, height: 28, borderRadius: "50%", border: `2px solid ${sel ? COLORS.navy : COLORS.border}`, background: sel ? COLORS.navy : "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 800, color: sel ? "#fff" : COLORS.muted, flexShrink: 0 }}>{["A","B","C","D"][oi]}</div>
                        <span style={{ fontSize: 13.5, lineHeight: 1.5, paddingTop: 3 }}>{opt}</span>
                      </div>
                    );
                  })}
                </div>
              )}
              {q.type === "True / False" && (
                <div style={{ display: "flex", gap: 12 }}>
                  {["True","False"].map(v => {
                    const sel = answers[q.id] === v;
                    return <div key={v} onClick={() => setAnswers(a => ({ ...a, [q.id]: v }))} style={{ flex: 1, padding: 16, borderRadius: 9, border: `1.5px solid ${sel ? COLORS.navy : COLORS.border}`, background: sel ? "#eef2ff" : COLORS.bg, fontSize: 14, fontWeight: 700, cursor: "pointer", textAlign: "center", color: sel ? COLORS.navy : COLORS.muted }}>{v}</div>;
                  })}
                </div>
              )}
              {(q.type === "Short Answer" || q.type === "Fill in the Blank") && (
                <textarea value={answers[q.id] || ""} onChange={e => setAnswers(a => ({ ...a, [q.id]: e.target.value }))} placeholder="Type your answer here…" style={{ width: "100%", border: `1.5px solid ${COLORS.border}`, borderRadius: 9, padding: "13px 16px", fontSize: 14, fontFamily: "inherit", color: COLORS.text, background: COLORS.bg, outline: "none", minHeight: 120, resize: "vertical" }} />
              )}
            </div>
          </div>

          {/* Nav buttons */}
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 20, maxWidth: 800 }}>
            <button onClick={() => setCurrent(c => Math.max(0, c - 1))} disabled={current === 0} style={{ background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "10px 24px", fontSize: 13, fontWeight: 600, cursor: "pointer", color: COLORS.text }}>← Previous</button>
            {current < EXAM_QUESTIONS.length - 1
              ? <button onClick={() => setCurrent(c => c + 1)} style={{ background: COLORS.navy, color: "#fff", border: "none", borderRadius: 8, padding: "10px 24px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Next →</button>
              : <button onClick={() => setSubmitted(true)} style={{ background: "#f0a500", color: "#172240", border: "none", borderRadius: 8, padding: "10px 24px", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>Submit Exam ✓</button>
            }
          </div>
        </div>
      </div>
    </div>
  );
}
