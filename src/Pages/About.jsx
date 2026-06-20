import { useState } from "react";
import { useNavigate } from "react-router-dom";
const features = [
  {
    icon: "🎓",
    title: "Experienced Trainers",
    desc: "Learn from certified professionals with 10+ years in communication coaching.",
  },
  {
    icon: "💡",
    title: "Modern Teaching Method",
    desc: "Interactive, activity-based learning designed for real-world fluency.",
  },
  {
    icon: "🎙️",
    title: "Live Practice Sessions",
    desc: "Speak, practice, and get instant feedback in live group sessions.",
  },
  {
    icon: "💼",
    title: "Interview Preparation",
    desc: "Mock interviews, GD rounds, and HR tips to crack any job interview.",
  },
];

const stats = [
  { value: "500+", label: "Students Trained" },
  { value: "10+", label: "Years Experience" },
  { value: "95%", label: "Success Rate" },
  { value: "30+", label: "Courses Offered" },
];

export default function About() {
  const [activeFeature, setActiveFeature] = useState(null);
const navigate = useNavigate();

  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", color: "#1a1a2e" }}>
      {/* Hero Section */}
      <section
  style={{
    background: `
      linear-gradient(
        rgba(26,26,46,0.82),
        rgba(15,52,96,0.82)
      ),
      url("https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1600&q=80")
    `,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundAttachment: "fixed",
    color: "#fff",
    padding: "80px 24px",
    textAlign: "center",
    position: "relative",
    overflow: "hidden",
  }}
>
        <div style={{ position: "relative", zIndex: 1, maxWidth: 720, margin: "0 auto" }}>
          <span
            style={{
              background: "#e94560",
              color: "#fff",
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: 2,
              padding: "6px 16px",
              borderRadius: 20,
              textTransform: "uppercase",
              display: "inline-block",
              marginBottom: 20,
            }}
          >
            About Us
          </span>
          <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", fontWeight: 800, margin: "0 0 16px", lineHeight: 1.2 }}>
            Transform Your English &<br />
            <span style={{ color: "#e94560" }}>Communication Skills</span>
          </h1>
          <p style={{ fontSize: 18, opacity: 0.85, maxWidth: 520, margin: "0 auto", lineHeight: 1.7 }}>
            We help students and professionals speak confidently, communicate clearly,
            and develop a personality that stands out.
          </p>
        </div>

        {/* Decorative circles */}
        <div style={{
          position: "absolute", top: -60, right: -60, width: 300, height: 300,
          borderRadius: "50%", border: "1px solid rgba(233,69,96,0.15)",
        }} />
        <div style={{
          position: "absolute", bottom: -80, left: -40, width: 240, height: 240,
          borderRadius: "50%", border: "1px solid rgba(255,255,255,0.08)",
        }} />
      </section>

      {/* Stats Bar */}
      <section
        style={{
          background: "#e94560",
          padding: "28px 24px",
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "0",
        }}
      >
        {stats.map((s, i) => (
          <div
            key={i}
            style={{
              textAlign: "center",
              color: "#fff",
              padding: "8px 40px",
              borderRight: i < stats.length - 1 ? "1px solid rgba(255,255,255,0.3)" : "none",
            }}
          >
            <div style={{ fontSize: 28, fontWeight: 800 }}>{s.value}</div>
            <div style={{ fontSize: 13, opacity: 0.85, marginTop: 2 }}>{s.label}</div>
          </div>
        ))}
      </section>

      {/* Who We Are */}
      <section
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "80px 24px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 48,
          alignItems: "center",
        }}
      >
        <div>
          <h2 style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 800, marginBottom: 16 }}>
            Who We Are
          </h2>
          <div
            style={{
              width: 48,
              height: 4,
              background: "#e94560",
              borderRadius: 2,
              marginBottom: 20,
            }}
          />
          <p style={{ fontSize: 16, lineHeight: 1.9, color: "#444", marginBottom: 16 }}>
            We are a dedicated English speaking and personality development institute helping
            students unlock their true potential. Our trainers bring decades of real-world
            experience to every session.
          </p>
          <p style={{ fontSize: 16, lineHeight: 1.9, color: "#444" }}>
            From grammar basics to corporate communication, we cover every stage of your
            journey — with live practice, mock interviews, and personalised feedback.
          </p>
          <button
          onClick={() => navigate("/democlass")}
            style={{
              marginTop: 28,
              background: "#1a1a2e",
              color: "#fff",
              border: "none",
              padding: "14px 32px",
              borderRadius: 8,
              fontWeight: 700,
              fontSize: 15,
              cursor: "pointer",
              transition: "background 0.2s",
            }}
            onMouseEnter={e => (e.target.style.background = "#e94560")}
            onMouseLeave={e => (e.target.style.background = "#1a1a2e")}
          >
            Get Started →
          </button>
        </div>
<div
  style={{
    position: "relative",
    borderRadius: "20px",
    overflow: "hidden",
    boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
  }}
>
  <img
    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80"
    alt="Students in a communication class"
    style={{
      width: "100%",
      display: "block",
      objectFit: "cover",
      aspectRatio: "4/3",
    }}
  />

  <div
    style={{
      position: "absolute",
      inset: 0,
      background:
        "linear-gradient(to top, rgba(26,26,46,0.75), rgba(26,26,46,0.1))",
    }}
  />

  <div
    style={{
      position: "absolute",
      bottom: "20px",
      left: "20px",
      color: "#fff",
    }}
  >
    <h3 style={{ margin: 0 }}>English Raj Academy</h3>
    <p style={{ margin: "5px 0 0" }}>
      Building confident speakers
    </p>
  </div>
</div>
      </section>

      {/* Features */}
      <section style={{ background: "#f8f9fc", padding: "70px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <h2 style={{ textAlign: "center", fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 800, marginBottom: 8 }}>
            Why Choose Us
          </h2>
          <p style={{ textAlign: "center", color: "#666", marginBottom: 40, fontSize: 16 }}>
            Everything you need to speak with confidence
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 20,
            }}
          >
            {features.map((f, i) => (
              <div
                key={i}
                onClick={() => setActiveFeature(activeFeature === i ? null : i)}
                style={{
                  background: activeFeature === i ? "#1a1a2e" : "#fff",
                  color: activeFeature === i ? "#fff" : "#1a1a2e",
                  border: activeFeature === i ? "2px solid #e94560" : "2px solid transparent",
                  borderRadius: 14,
                  padding: "28px 24px",
                  cursor: "pointer",
                  transition: "all 0.25s ease",
                  boxShadow: activeFeature === i
                    ? "0 12px 32px rgba(233,69,96,0.25)"
                    : "0 2px 12px rgba(0,0,0,0.07)",
                  transform: activeFeature === i ? "translateY(-4px)" : "translateY(0)",
                }}
              >
                <div style={{ fontSize: 36, marginBottom: 12 }}>{f.icon}</div>
                <h3 style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}>{f.title}</h3>
                <p
                  style={{
                    fontSize: 14,
                    lineHeight: 1.7,
                    color: activeFeature === i ? "rgba(255,255,255,0.8)" : "#666",
                    margin: 0,
                  }}
                >
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        style={{
          background: "linear-gradient(135deg, #1a1a2e, #0f3460)",
          color: "#fff",
          padding: "70px 24px",
          textAlign: "center",
        }}
      >
        <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2.2rem)", fontWeight: 800, marginBottom: 12 }}>
          Ready to Speak with Confidence?
        </h2>
        <p style={{ fontSize: 16, opacity: 0.8, marginBottom: 32, maxWidth: 420, margin: "0 auto 32px" }}>
          Join hundreds of students who transformed their communication skills with us.
        </p>
        
      </section>
    </div>
  );
}