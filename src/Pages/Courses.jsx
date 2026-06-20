import { useState } from "react";
import { useNavigate } from "react-router-dom";
const courses = [
  {
    title: "Spoken English",
    icon: "🗣️",
    duration: "3 Months",
    level: "Beginner",
    tag: "Most Popular",
    desc: "Build fluency and confidence in everyday spoken English with guided practice and real-life conversations.",
    topics: ["Daily conversation", "Pronunciation", "Fluency drills", "Group discussions"],
  },
  {
    title: "Grammar Mastery",
    icon: "📖",
    duration: "2 Months",
    level: "All Levels",
    tag: null,
    desc: "Master English grammar from the basics to advanced usage through structured exercises and writing practice.",
    topics: ["Tenses & articles", "Sentence structure", "Common errors", "Written practice"],
  },
  {
    title: "Interview Preparation",
    icon: "💼",
    duration: "1 Month",
    level: "Intermediate",
    tag: "High Demand",
    desc: "Crack any interview with mock sessions, HR tips, and body language coaching from industry experts.",
    topics: ["Mock interviews", "HR questions", "Body language", "Resume tips"],
  },
  {
    title: "Personality Development",
    icon: "🌟",
    duration: "2 Months",
    level: "All Levels",
    tag: null,
    desc: "Develop a confident, positive personality with soft skills training, etiquette, and leadership exercises.",
    topics: ["Confidence building", "Soft skills", "Leadership", "Etiquette"],
  },
  {
    title: "Public Speaking",
    icon: "🎙️",
    duration: "6 Weeks",
    level: "Intermediate",
    tag: null,
    desc: "Overcome stage fear and learn to deliver impactful speeches, presentations, and group talks.",
    topics: ["Stage confidence", "Speech structure", "Presentations", "Debate practice"],
  },
  {
    title: "IELTS Preparation",
    icon: "🏆",
    duration: "3 Months",
    level: "Advanced",
    tag: "Exam Focused",
    desc: "Comprehensive IELTS prep covering all four modules — Listening, Reading, Writing, and Speaking.",
    topics: ["Listening & Reading", "Writing Task 1 & 2", "Speaking band tips", "Full mock tests"],
  },
];

const levelColors = {
  "Beginner":     { bg: "#e8f5e9", color: "#2e7d32" },
  "Intermediate": { bg: "#fff3e0", color: "#e65100" },
  "Advanced":     { bg: "#fce4ec", color: "#c62828" },
  "All Levels":   { bg: "#e3f2fd", color: "#1565c0" },
};
export default function Courses() {
  const [active, setActive] = useState(null);
  const [filter, setFilter] = useState("All");

const navigate = useNavigate();
  const levels = ["All", "Beginner", "Intermediate", "Advanced", "All Levels"];
  const filtered = filter === "All" ? courses : courses.filter(c => c.level === filter);

  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", color: "#1a1a2e" }}>

      {/* Hero */}
      <section
  style={{
    background: `
      linear-gradient(
        rgba(26,26,46,0.82),
        rgba(15,52,96,0.82)
      ),
      url("https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1600&q=80")
    `,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundAttachment: "fixed",
    color: "#fff",
    padding: "72px 24px",
    textAlign: "center",
    position: "relative",
    overflow: "hidden",
  }}
>
        <div style={{ position: "relative", zIndex: 1 }}>
          <span style={{
            background: "#e94560", color: "#fff", fontSize: 12, fontWeight: 700,
            letterSpacing: 2, padding: "6px 16px", borderRadius: 20,
            textTransform: "uppercase", display: "inline-block", marginBottom: 18,
          }}>Our Courses</span>
          <h1 style={{ fontSize: "clamp(1.8rem, 5vw, 3rem)", fontWeight: 800, margin: "0 0 14px" }}>
            Learn, Speak &{" "}
            <span style={{ color: "#e94560" }}>Succeed</span>
          </h1>
          <p style={{ fontSize: 17, opacity: 0.8, maxWidth: 480, margin: "0 auto" }}>
            Choose from 6 expertly designed courses and take the next step in your communication journey.
          </p>
        </div>
        <div style={{
          position: "absolute", top: -60, right: -60, width: 280, height: 280,
          borderRadius: "50%", border: "1px solid rgba(233,69,96,0.15)",
        }} />
        <div style={{
          position: "absolute", bottom: -70, left: -40, width: 220, height: 220,
          borderRadius: "50%", border: "1px solid rgba(255,255,255,0.08)",
        }} />
      </section>

      {/* Filter */}
      <section style={{ background: "#f8f9fc", padding: "28px 24px", textAlign: "center" }}>
        <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
          {levels.map(l => (
            <button
              key={l}
              onClick={() => setFilter(l)}
              style={{
                padding: "9px 20px", borderRadius: 24, fontSize: 14, fontWeight: 600,
                cursor: "pointer", border: "1.5px solid",
                transition: "all 0.2s",
                background: filter === l ? "#1a1a2e" : "#fff",
                color: filter === l ? "#fff" : "#444",
                borderColor: filter === l ? "#1a1a2e" : "#ddd",
              }}
            >
              {l}
            </button>
          ))}
        </div>
      </section>

      {/* Cards Grid */}
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "56px 24px" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: 24,
        }}>
          {filtered.map((course, i) => {
            const isOpen = active === i;
            const lc = levelColors[course.level];
            return (
              <div
                key={i}
                style={{
                  background: "#fff",
                  borderRadius: 16,
                  border: isOpen ? "2px solid #e94560" : "1.5px solid #efefef",
                  boxShadow: isOpen
                    ? "0 12px 36px rgba(233,69,96,0.15)"
                    : "0 2px 12px rgba(0,0,0,0.06)",
                  transition: "all 0.25s ease",
transform: isOpen ? "translateY(-8px)" : "translateY(0)",
cursor: "pointer",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                {/* Card Top */}
                <div style={{
                  background: isOpen
                    ? "linear-gradient(135deg, #1a1a2e, #0f3460)"
                    : "#f8f9fc",
                  padding: "24px 24px 20px",
                  transition: "background 0.3s",
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div style={{
                      fontSize: 36, width: 60, height: 60, borderRadius: 14,
                      background: isOpen ? "rgba(255,255,255,0.1)" : "#fff",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                    }}>
                      {course.icon}
                    </div>
                    {course.tag && (
                      <span style={{
                        background: "#e94560", color: "#fff",
                        fontSize: 11, fontWeight: 700, letterSpacing: 0.5,
                        padding: "4px 12px", borderRadius: 20,
                      }}>
                        {course.tag}
                      </span>
                    )}
                  </div>
                  <h3 style={{
                    fontSize: 18, fontWeight: 800, margin: "14px 0 0",
                    color: isOpen ? "#fff" : "#1a1a2e",
                  }}>
                    {course.title}
                  </h3>
                </div>

                {/* Card Body */}
                <div style={{ padding: "20px 24px", flex: 1, display: "flex", flexDirection: "column" }}>
                  <div style={{ display: "flex", gap: 8, marginBottom: 14, flexWrap: "wrap" }}>
                    <span style={{
                      background: lc.bg, color: lc.color,
                      fontSize: 12, fontWeight: 700, padding: "4px 12px", borderRadius: 20,
                    }}>
                      {course.level}
                    </span>
                    <span style={{
                      background: "#f0f0f0", color: "#555",
                      fontSize: 12, fontWeight: 600, padding: "4px 12px", borderRadius: 20,
                    }}>
                      ⏱ {course.duration}
                    </span>
                  </div>

                  <p style={{ fontSize: 14, color: "#666", lineHeight: 1.75, margin: "0 0 16px", flex: 1 }}>
                    {course.desc}
                  </p>

                  {/* Expandable topics */}
                  {isOpen && (
                    <div style={{ marginBottom: 16 }}>
                      <p style={{ fontSize: 12, fontWeight: 700, color: "#e94560", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>
                        What you'll learn
                      </p>
                      <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 6 }}>
                        {course.topics.map((t, j) => (
                          <li key={j} style={{ fontSize: 14, color: "#333", display: "flex", alignItems: "center", gap: 8 }}>
                            <span style={{ color: "#e94560", fontWeight: 700 }}>✓</span> {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div style={{ display: "flex", gap: 10 }}>
                    <button
                      onClick={() => setActive(isOpen ? null : i)}
                      style={{
                        flex: 1, padding: "11px 0", borderRadius: 9, fontSize: 14,
                        fontWeight: 700, cursor: "pointer", border: "1.5px solid #1a1a2e",
                        background: isOpen ? "#1a1a2e" : "transparent",
                        color: isOpen ? "#fff" : "#1a1a2e",
                        transition: "all 0.2s",
                      }}
                    >
                      {isOpen ? "Hide Details ▲" : "View Details ▼"}
                    </button>
                    <button 
                     onClick={() => navigate("/democlass")}
                    style={{
                      flex: 1, padding: "11px 0", borderRadius: 9, fontSize: 14,
                      fontWeight: 700, cursor: "pointer", border: "none",
                      background: "#e94560", color: "#fff", transition: "background 0.2s",
                    }}
                      onMouseEnter={e => (e.target.style.background = "#c73652")}
                      onMouseLeave={e => (e.target.style.background = "#e94560")}
                    >
                      Enroll Now
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "60px 0", color: "#aaa" }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>🔍</div>
            <p style={{ fontSize: 16 }}>No courses found for this level.</p>
          </div>
        )}
      </section>

      {/* CTA */}
      <section style={{
        background: "linear-gradient(135deg, #1a1a2e, #0f3460)",
        color: "#fff", padding: "64px 24px", textAlign: "center",
      }}>
        <h2 style={{ fontSize: "clamp(1.4rem, 3vw, 2rem)", fontWeight: 800, marginBottom: 12 }}>
          Not Sure Which Course to Pick?
        </h2>
        <p style={{ fontSize: 16, opacity: 0.8, marginBottom: 32, maxWidth: 420, margin: "0 auto 32px" }}>
          Talk to our counsellor — we'll guide you to the right course for your goals.
        </p><button
  onClick={() => navigate("/counselling")}
  style={{
    background: "#e94560",
    color: "#fff",
    border: "none",
    padding: "15px 40px",
    borderRadius: "8px",
    fontWeight: "700",
    cursor: "pointer",
  }}
>
  📞 Book a Free Counselling
</button>
      </section>

    </div>
  );
}