import { useState } from "react";

const skills = [
  { label: "Spoken English", pct: 98 },
  { label: "Personality Development", pct: 95 },
  { label: "Interview Coaching", pct: 92 },
  { label: "Public Speaking", pct: 90 },
];

const badges = [
  { icon: "🎓", text: "Certified Trainer" },
  { icon: "🏆", text: "Award Winner 2022" },
  { icon: "📚", text: "Published Author" },
  { icon: "🌍", text: "International Speaker" },
];

const testimonials = [
  { name: "Priya S.", text: "Raj Sir changed the way I speak. I cleared my interview in the first attempt!", course: "Interview Prep" },
  { name: "Rohan M.", text: "His teaching style is so practical. I gained confidence in just 2 months.", course: "Spoken English" },
  { name: "Sneha P.", text: "Best trainer I've ever met. Patient, knowledgeable and very motivating!", course: "IELTS Prep" },
];

export default function Teachers() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", color: "#1a1a2e" }}>

      {/* Hero */}
      <section
  style={{
    background: `
      linear-gradient(
        rgba(26,26,46,0.85),
        rgba(15,52,96,0.85)
      ),
      url("https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1600&q=80")
    `,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundAttachment: "fixed",
    color: "#fff",
    padding: "90px 24px",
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
          }}>Our Trainer</span>
          <h1 style={{ fontSize: "clamp(1.8rem, 5vw, 3rem)", fontWeight: 800, margin: "0 0 14px" }}>
            Meet <span style={{ color: "#e94560" }}>Raj Sir</span>
          </h1>
          <p style={{ fontSize: 17, opacity: 0.8, maxWidth: 500, margin: "0 auto" }}>
            Founder of English Raj Academy — transforming communication skills for over a decade.
          </p>
        </div>
        <div style={{ position: "absolute", top: -60, right: -60, width: 280, height: 280, borderRadius: "50%", border: "1px solid rgba(233,69,96,0.15)" }} />
        <div style={{ position: "absolute", bottom: -70, left: -40, width: 220, height: 220, borderRadius: "50%", border: "1px solid rgba(255,255,255,0.08)" }} />
      </section>

      {/* Profile Section */}
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "72px 24px" }}>
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 56, alignItems: "center",
        }}>
          {/* Image + Badges */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
            <div style={{ position: "relative" }}>
              <img
                src="https://randomuser.me/api/portraits/men/32.jpg"
                alt="Raj Sir"
                style={{ width: 280, height: 280, borderRadius: "50%", objectFit: "cover", border: "6px solid #fff", boxShadow: "0 12px 40px rgba(0,0,0,0.15)", display: "block" }}
              />
              <div style={{
                position: "absolute", bottom: 8, right: 8,
                background: "#e94560", color: "#fff", borderRadius: "50%",
                width: 60, height: 60, display: "flex", alignItems: "center",
                justifyContent: "center", fontSize: 24, boxShadow: "0 4px 16px rgba(233,69,96,0.4)",
              }}>⭐</div>
            </div>

            {/* Badges */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center" }}>
              {badges.map((b, i) => (
                <span key={i} style={{
                  background: "#f8f9fc", border: "1.5px solid #efefef",
                  borderRadius: 24, padding: "7px 16px", fontSize: 13,
                  fontWeight: 600, color: "#1a1a2e", display: "flex", alignItems: "center", gap: 6,
                }}>
                  {b.icon} {b.text}
                </span>
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            <h2 style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 800, marginBottom: 4 }}>Raj Sir</h2>
            <p style={{ color: "#e94560", fontWeight: 700, fontSize: 16, marginBottom: 20 }}>
              Spoken English & Communication Expert
            </p>
            <div style={{ width: 44, height: 4, background: "#e94560", borderRadius: 2, marginBottom: 20 }} />
            <p style={{ fontSize: 15, color: "#555", lineHeight: 1.9, marginBottom: 24 }}>
              With more than 10 years of experience in English speaking, personality development,
              interview preparation, and public speaking, Raj Sir has helped hundreds of students
              and professionals gain confidence and transform their communication skills from the ground up.
            </p>

            {/* Skills */}
            {/* <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 28 }}>
              {skills.map((s, i) => (
                <div key={i}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                    <span style={{ fontSize: 13, fontWeight: 700, color: "#333" }}>{s.label}</span>
                    <span style={{ fontSize: 13, fontWeight: 700, color: "#e94560" }}>{s.pct}%</span>
                  </div>
                  <div style={{ background: "#f0f0f0", borderRadius: 8, height: 8, overflow: "hidden" }}>
                    <div style={{
                      width: `${s.pct}%`, height: "100%",
                      background: "linear-gradient(90deg, #e94560, #0f3460)",
                      borderRadius: 8,
                    }} />
                  </div>
                </div>
              ))}
            </div> */}
{/* 
            <button style={{
              background: "#e94560", color: "#fff", border: "none",
              padding: "13px 32px", borderRadius: 9, fontWeight: 700,
              fontSize: 15, cursor: "pointer",
            }}>
              Book a Session →
            </button> */}
          </div>
        </div>
      </section>

      {/* Stats
      <section style={{ background: "#e94560", padding: "28px 24px" }}>
        <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap" }}>
          {[["10+", "Years Experience"], ["500+", "Students Trained"], ["95%", "Success Rate"], ["30+", "Batches Completed"]].map(([v, l], i, arr) => (
            <div key={i} style={{
              textAlign: "center", color: "#fff", padding: "8px 40px",
              borderRight: i < arr.length - 1 ? "1px solid rgba(255,255,255,0.3)" : "none",
            }}>
              <div style={{ fontSize: 28, fontWeight: 800 }}>{v}</div>
              <div style={{ fontSize: 13, opacity: 0.85, marginTop: 2 }}>{l}</div>
            </div>
          ))}
        </div>
      </section> */}

      {/* Testimonials */}
      <section style={{ maxWidth: 900, margin: "0 auto", padding: "72px 24px", textAlign: "center" }}>
        <h2 style={{ fontSize: "clamp(1.4rem, 3vw, 2rem)", fontWeight: 800, marginBottom: 8 }}>Student Reviews</h2>
        <p style={{ color: "#888", marginBottom: 36, fontSize: 15 }}>What our students say about Raj Sir</p>

        <div style={{
          background: "#fff", borderRadius: 18, padding: "40px 36px",
          boxShadow: "0 8px 40px rgba(0,0,0,0.08)", border: "1.5px solid #f0f0f0",
          minHeight: 160,
        }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>❝</div>
          <p style={{ fontSize: 17, color: "#333", lineHeight: 1.8, fontStyle: "italic", margin: "0 0 20px" }}>
            {testimonials[activeTestimonial].text}
          </p>
          <p style={{ fontWeight: 800, color: "#1a1a2e", margin: 0 }}>
            {testimonials[activeTestimonial].name}
          </p>
          <p style={{ fontSize: 13, color: "#e94560", margin: "4px 0 0", fontWeight: 600 }}>
            {testimonials[activeTestimonial].course}
          </p>
        </div>

        <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 20 }}>
          {testimonials.map((_, i) => (
            <button key={i} onClick={() => setActiveTestimonial(i)} style={{
              width: i === activeTestimonial ? 28 : 10, height: 10,
              borderRadius: 6, border: "none", cursor: "pointer",
              background: i === activeTestimonial ? "#e94560" : "#ddd",
              transition: "all 0.3s",
            }} />
          ))}
        </div>
      </section>

      {/* Quote */}
      <section style={{ background: "#f8f9fc", padding: "56px 24px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto", textAlign: "center", background: "#fff", borderRadius: 18, padding: "48px 40px", boxShadow: "0 4px 24px rgba(0,0,0,0.06)", borderLeft: "5px solid #e94560" }}>
          <div style={{ fontSize: 40, color: "#e94560", marginBottom: 16 }}>❝</div>
          <h3 style={{ fontSize: "clamp(1.1rem, 2.5vw, 1.5rem)", fontWeight: 700, color: "#1a1a2e", lineHeight: 1.7, margin: "0 0 16px" }}>
            Confidence comes from practice. Communication is a skill that anyone can learn.
          </h3>
          <p style={{ color: "#888", fontSize: 15, margin: 0 }}>— Raj Sir, Founder of English Raj Academy</p>
        </div>
      </section>

      {/* CTA */}
      <section style={{
        background: "linear-gradient(135deg, #1a1a2e, #0f3460)",
        color: "#fff", padding: "64px 24px", textAlign: "center",
      }}>
        <h2 style={{ fontSize: "clamp(1.4rem, 3vw, 2rem)", fontWeight: 800, marginBottom: 12 }}>
          Learn Directly from Raj Sir
        </h2>
        <p style={{ fontSize: 16, opacity: 0.8, maxWidth: 420, margin: "0 auto 32px" }}>
          Join a batch today and start your journey to confident communication.
        </p>
       
      </section>

    </div>
  );
}