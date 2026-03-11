import { useState } from "react";
import { COLORS } from "../data/constants";
import { QUIZ_QUESTIONS_BUILDER } from "../data/appData";

export default function QuizBuilder({ setPage }) {
  const [questions, setQuestions] = useState(QUIZ_QUESTIONS_BUILDER);
  const [activeQ, setActiveQ]     = useState(0);
  const [qText, setQText]         = useState(questions[0]?.text || "");
  const [qType, setQType]         = useState(questions[0]?.type || "Multiple Choice");
  const [options, setOptions]     = useState(["101010","101100","011010","101001"]);
  const [correctIdx, setCorrectIdx] = useState(0);

  const addQuestion = () => {
    const newQ = { id: Date.now(), text: "New question", type: "Multiple Choice", pts: 2 };
    setQuestions(qs => [...qs, newQ]);
    setActiveQ(questions.length);
    setQText("New question");
  };

  const deleteQuestion = i => {
    setQuestions(qs => qs.filter((_, idx) => idx !== i));
    setActiveQ(Math.max(0, activeQ - 1));
  };

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
      {/* Hero */}
      <div style={{ background: "linear-gradient(135deg,#1e2d4d 0%,#2e4270 55%,#1a3a5c 100%)", padding: "20px 32px 18px", flexShrink: 0 }}>
        <div onClick={() => setPage("activities")} style={{ display: "inline-flex", alignItems: "center", gap: 5, color: "rgba(255,255,255,.6)", fontSize: 12, cursor: "pointer", marginBottom: 8 }}>← Back to Activity Manager</div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
          <div>
            <h1 style={{ fontSize: 20, fontWeight: 800, color: "#fff", marginBottom: 5 }}>Quiz Builder</h1>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              {["📋 ITC-129 · Computer Organization", `🔢 ${questions.length} Questions`, `⭐ ${questions.reduce((s, q) => s + q.pts, 0)} Total Points`].map(s => (
                <span key={s} style={{ fontSize: 12, color: "rgba(255,255,255,.7)" }}>{s}</span>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 16px", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer", border: "1.5px solid rgba(255,255,255,.3)", background: "rgba(255,255,255,.1)", color: "#fff" }}>👁 Preview</button>
            <button style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 16px", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer", border: "none", background: "#f0a500", color: "#172240" }}>✓ Publish Quiz</button>
          </div>
        </div>
      </div>

      <div style={{ flex: 1, display: "flex", alignItems: "flex-start", overflow: "hidden" }}>
        {/* Question List */}
        <div style={{ width: 280, flexShrink: 0, background: "#fff", borderRight: `1px solid ${COLORS.border}`, display: "flex", flexDirection: "column", height: "100%", overflow: "hidden" }}>
          <div style={{ padding: "14px 16px", borderBottom: `1px solid ${COLORS.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h4 style={{ fontSize: 13, fontWeight: 700 }}>Questions</h4>
            <span style={{ background: COLORS.navy, color: "#fff", fontSize: 10, fontWeight: 700, borderRadius: 99, padding: "2px 8px" }}>{questions.length}</span>
          </div>
          <div style={{ flex: 1, overflowY: "auto", padding: 10, display: "flex", flexDirection: "column", gap: 6 }}>
            {questions.map((q, i) => (
              <div key={q.id} onClick={() => { setActiveQ(i); setQText(q.text); setQType(q.type); }} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 8, border: `1.5px solid ${activeQ === i ? COLORS.navy : COLORS.border}`, cursor: "pointer", background: activeQ === i ? "#eef2ff" : COLORS.bg, position: "relative" }}>
                <div style={{ width: 24, height: 24, borderRadius: 6, background: activeQ === i ? "#f0a500" : COLORS.navy, color: activeQ === i ? "#172240" : "#fff", fontSize: 11, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{i + 1}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: COLORS.text, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{q.text}</div>
                  <div style={{ fontSize: 10, color: COLORS.muted, marginTop: 2 }}>{q.type} · {q.pts} pts</div>
                </div>
                <button onClick={e => { e.stopPropagation(); deleteQuestion(i); }} style={{ background: "none", border: "none", cursor: "pointer", color: COLORS.border, fontSize: 14, padding: 2, borderRadius: 4 }}>✕</button>
              </div>
            ))}
          </div>
          <button onClick={addQuestion} style={{ margin: 10, border: `2px dashed ${COLORS.border}`, borderRadius: 8, padding: 10, background: "none", cursor: "pointer", fontSize: 13, fontWeight: 600, color: COLORS.muted, display: "flex", alignItems: "center", justifyContent: "center", gap: 6, fontFamily: "inherit" }}>+ Add Question</button>
        </div>

        {/* Editor */}
        <div style={{ flex: 1, padding: "24px 28px", display: "flex", flexDirection: "column", gap: 18, overflowY: "auto", height: "100%" }}>
          {/* Quiz Settings */}
          <div style={{ background: "#fff", border: `1px solid ${COLORS.border}`, borderRadius: 12, overflow: "hidden" }}>
            <div style={{ padding: "14px 20px", borderBottom: `1px solid ${COLORS.border}`, background: "linear-gradient(to right,#f8faff,#fff)" }}>
              <h3 style={{ fontSize: 14, fontWeight: 700 }}>⚙️ Quiz Settings</h3>
            </div>
            <div style={{ padding: 20, display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px 20px" }}>
              {[["Quiz Title","Prelim Examination — Computer Organization"],["Course","ITC-129 · Computer Organization"],["Time Limit","60 minutes"],["Total Points","22 points"],["Available From","March 13, 2026"],["Available Until","March 13, 2026"]].map(([label, val]) => (
                <div key={label} style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                  <label style={{ fontSize: 11, fontWeight: 700, color: COLORS.muted, textTransform: "uppercase", letterSpacing: ".07em" }}>{label}</label>
                  <input defaultValue={val} style={{ border: `1.5px solid ${COLORS.border}`, borderRadius: 8, padding: "9px 13px", fontSize: 13, fontFamily: "inherit", color: COLORS.text, background: COLORS.bg, outline: "none" }} />
                </div>
              ))}
            </div>
          </div>

          {/* Question Editor */}
          {questions[activeQ] && (
            <div style={{ background: "#fff", border: `1px solid ${COLORS.border}`, borderRadius: 12, overflow: "hidden" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 20px", borderBottom: `1px solid ${COLORS.border}`, background: "linear-gradient(to right,#f8faff,#fff)" }}>
                <div style={{ width: 28, height: 28, borderRadius: 7, background: COLORS.navy, color: "#fff", fontSize: 12, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center" }}>{activeQ + 1}</div>
                <h3 style={{ fontSize: 14, fontWeight: 700, flex: 1 }}>Question Editor</h3>
                <select value={qType} onChange={e => setQType(e.target.value)} style={{ border: `1.5px solid ${COLORS.border}`, borderRadius: 7, padding: "6px 12px", fontSize: 12, fontFamily: "inherit", background: COLORS.bg, outline: "none", cursor: "pointer" }}>
                  {["Multiple Choice","True / False","Short Answer","Matching"].map(t => <option key={t}>{t}</option>)}
                </select>
                <input type="number" defaultValue={questions[activeQ].pts} style={{ width: 70, border: `1.5px solid ${COLORS.border}`, borderRadius: 7, padding: "6px 10px", fontSize: 12, fontFamily: "inherit", background: COLORS.bg, outline: "none" }} />
                <span style={{ fontSize: 12, color: COLORS.muted }}>pts</span>
              </div>
              <div style={{ padding: 20 }}>
                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontSize: 11, fontWeight: 700, color: COLORS.muted, textTransform: "uppercase", letterSpacing: ".07em", display: "block", marginBottom: 5 }}>Question Text</label>
                  <textarea value={qText} onChange={e => setQText(e.target.value)} style={{ width: "100%", border: `1.5px solid ${COLORS.border}`, borderRadius: 8, padding: "9px 13px", fontSize: 13, fontFamily: "inherit", color: COLORS.text, background: COLORS.bg, outline: "none", minHeight: 80, resize: "vertical" }} />
                </div>

                {qType === "Multiple Choice" && (
                  <div>
                    <label style={{ fontSize: 11, fontWeight: 700, color: COLORS.muted, textTransform: "uppercase", letterSpacing: ".07em", display: "block", marginBottom: 10 }}>Answer Choices</label>
                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      {options.map((opt, oi) => (
                        <div key={oi} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <div onClick={() => setCorrectIdx(oi)} style={{ width: 28, height: 28, borderRadius: "50%", border: `2px solid ${correctIdx === oi ? COLORS.success : COLORS.border}`, background: correctIdx === oi ? COLORS.success : "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 800, color: correctIdx === oi ? "#fff" : COLORS.muted, cursor: "pointer", flexShrink: 0 }}>{["A","B","C","D"][oi]}</div>
                          <input value={opt} onChange={e => { const o = [...options]; o[oi] = e.target.value; setOptions(o); }} style={{ flex: 1, border: `1.5px solid ${correctIdx === oi ? COLORS.success : COLORS.border}`, borderRadius: 8, padding: "8px 12px", fontSize: 13, fontFamily: "inherit", background: correctIdx === oi ? "#f0fdf4" : COLORS.bg, outline: "none" }} />
                        </div>
                      ))}
                    </div>
                    <p style={{ fontSize: 11, color: COLORS.muted, marginTop: 8 }}>Click the letter to mark correct answer</p>
                  </div>
                )}
                {qType === "True / False" && (
                  <div style={{ display: "flex", gap: 12 }}>
                    {["True","False"].map(v => <div key={v} style={{ flex: 1, padding: 16, borderRadius: 9, border: `1.5px solid ${v === "True" ? COLORS.success : COLORS.border}`, background: v === "True" ? "#f0fdf4" : COLORS.bg, fontSize: 14, fontWeight: 700, textAlign: "center", cursor: "pointer" }}>{v}</div>)}
                  </div>
                )}
                {qType === "Short Answer" && (
                  <textarea disabled placeholder="Students will type their answer here…" style={{ width: "100%", border: `1.5px solid ${COLORS.border}`, borderRadius: 8, padding: "9px 13px", fontSize: 13, fontFamily: "inherit", background: "#f8f8f8", outline: "none", minHeight: 80, resize: "vertical", color: COLORS.muted }} />
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
