import { useState } from "react";

const contactInfo = [
  { icon: "📍", label: "Address", value: "Pune, Maharashtra, India" },
  { icon: "📞", label: "Phone", value: "+91 9999999999" },
  { icon: "✉️", label: "Email", value: "info@academy.com" },
  { icon: "🕐", label: "Working Hours", value: "Mon – Sat: 9:00 AM – 7:00 PM" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email";
    if (!form.message.trim()) e.message = "Message is required";
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setSubmitted(true);
  };

  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", color: "#1a1a2e" }}>

      {/* Hero */}
      <section
  style={{
    backgroundImage: `
      linear-gradient(
        rgba(26,26,46,0.80),
        rgba(15,52,96,0.85)
      ),
      url("https://images.unsplash.com/photo-1551434678-e076c223a692?w=1600")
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
          }}>Contact Us</span>
          <h1 style={{ fontSize: "clamp(1.8rem, 5vw, 3rem)", fontWeight: 800, margin: "0 0 14px" }}>
            Get In <span style={{ color: "#e94560" }}>Touch</span>
          </h1>
          <p style={{ fontSize: 17, opacity: 0.8, maxWidth: 480, margin: "0 auto" }}>
            Have a question or want to enroll? We'd love to hear from you.
          </p>
        </div>
        <div style={{ position: "absolute", top: -60, right: -60, width: 280, height: 280, borderRadius: "50%", border: "1px solid rgba(233,69,96,0.15)" }} />
        <div style={{ position: "absolute", bottom: -70, left: -40, width: 220, height: 220, borderRadius: "50%", border: "1px solid rgba(255,255,255,0.08)" }} />
      </section>

      {/* Main Content */}
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "72px 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 48, alignItems: "start" }}>

          {/* Left: Contact Info */}
          <div>
            <h2 style={{ fontSize: "1.6rem", fontWeight: 800, marginBottom: 8 }}>Contact Information</h2>
            <div style={{ width: 44, height: 4, background: "#e94560", borderRadius: 2, marginBottom: 24 }} />
            <p style={{ color: "#555", fontSize: 15, lineHeight: 1.8, marginBottom: 32 }}>
              Reach out through any of the channels below or fill the form and we'll get back to you within 24 hours.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {contactInfo.map((item, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "flex-start", gap: 16,
                  background: "#f8f9fc", borderRadius: 12, padding: "16px 20px", border: "1.5px solid #f0f0f0",
                }}>
                  <div style={{
                    fontSize: 22, width: 44, height: 44, borderRadius: 10, background: "#fff",
                    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                    boxShadow: "0 2px 8px rgba(0,0,0,0.07)",
                  }}>{item.icon}</div>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: "#e94560", textTransform: "uppercase", letterSpacing: 1, marginBottom: 2 }}>{item.label}</div>
                    <div style={{ fontSize: 15, color: "#1a1a2e", fontWeight: 500 }}>{item.value}</div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 32 }}>
              <p style={{ fontSize: 13, fontWeight: 700, color: "#888", textTransform: "uppercase", letterSpacing: 1, marginBottom: 12 }}>Follow Us</p>
              <div style={{ display: "flex", gap: 10 }}>
                {["📘 Facebook", "📸 Instagram", "💼 LinkedIn"].map((s, i) => (
                  <button key={i} style={{ background: "#1a1a2e", color: "#fff", border: "none", borderRadius: 8, padding: "8px 14px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>{s}</button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div style={{ background: "#fff", borderRadius: 18, padding: "36px 32px", boxShadow: "0 8px 40px rgba(0,0,0,0.09)", border: "1.5px solid #f0f0f0" }}>
            {submitted ? (
              <div style={{ textAlign: "center", padding: "40px 0" }}>
                <div style={{ fontSize: 56, marginBottom: 16 }}>✅</div>
                <h3 style={{ fontSize: "1.4rem", fontWeight: 800, marginBottom: 8 }}>Message Sent!</h3>
                <p style={{ color: "#666", fontSize: 15 }}>Thanks for reaching out. We'll get back to you within 24 hours.</p>
                <button onClick={() => { setForm({ name: "", email: "", message: "" }); setSubmitted(false); }} style={{ marginTop: 24, background: "#e94560", color: "#fff", border: "none", borderRadius: 8, padding: "12px 28px", fontWeight: 700, fontSize: 15, cursor: "pointer" }}>Send Another</button>
              </div>
            ) : (
              <>
                <h2 style={{ fontSize: "1.4rem", fontWeight: 800, marginBottom: 6 }}>Send a Message</h2>
                <p style={{ color: "#888", fontSize: 14, marginBottom: 28 }}>We usually respond within 24 hours.</p>

                <div style={{ marginBottom: 18 }}>
                  <label style={{ fontSize: 13, fontWeight: 700, color: "#444", display: "block", marginBottom: 6 }}>Full Name *</label>
                  <input value={form.name} onChange={e => { setForm({ ...form, name: e.target.value }); setErrors({ ...errors, name: "" }); }} placeholder="Your full name"
                    style={{ width: "100%", padding: "12px 14px", borderRadius: 8, fontSize: 15, border: errors.name ? "1.5px solid #e94560" : "1.5px solid #ddd", outline: "none", boxSizing: "border-box" }}
                    onFocus={e => (e.target.style.border = "1.5px solid #0f3460")}
                    onBlur={e => (e.target.style.border = errors.name ? "1.5px solid #e94560" : "1.5px solid #ddd")}
                  />
                  {errors.name && <p style={{ color: "#e94560", fontSize: 12, marginTop: 4 }}>{errors.name}</p>}
                </div>

                <div style={{ marginBottom: 18 }}>
                  <label style={{ fontSize: 13, fontWeight: 700, color: "#444", display: "block", marginBottom: 6 }}>Email Address *</label>
                  <input value={form.email} onChange={e => { setForm({ ...form, email: e.target.value }); setErrors({ ...errors, email: "" }); }} placeholder="you@example.com"
                    style={{ width: "100%", padding: "12px 14px", borderRadius: 8, fontSize: 15, border: errors.email ? "1.5px solid #e94560" : "1.5px solid #ddd", outline: "none", boxSizing: "border-box" }}
                    onFocus={e => (e.target.style.border = "1.5px solid #0f3460")}
                    onBlur={e => (e.target.style.border = errors.email ? "1.5px solid #e94560" : "1.5px solid #ddd")}
                  />
                  {errors.email && <p style={{ color: "#e94560", fontSize: 12, marginTop: 4 }}>{errors.email}</p>}
                </div>

                <div style={{ marginBottom: 24 }}>
                  <label style={{ fontSize: 13, fontWeight: 700, color: "#444", display: "block", marginBottom: 6 }}>Message *</label>
                  <textarea rows={5} value={form.message} onChange={e => { setForm({ ...form, message: e.target.value }); setErrors({ ...errors, message: "" }); }} placeholder="Write your message here..."
                    style={{ width: "100%", padding: "12px 14px", borderRadius: 8, fontSize: 15, border: errors.message ? "1.5px solid #e94560" : "1.5px solid #ddd", outline: "none", boxSizing: "border-box", resize: "vertical", fontFamily: "inherit" }}
                    onFocus={e => (e.target.style.border = "1.5px solid #0f3460")}
                    onBlur={e => (e.target.style.border = errors.message ? "1.5px solid #e94560" : "1.5px solid #ddd")}
                  />
                  {errors.message && <p style={{ color: "#e94560", fontSize: 12, marginTop: 4 }}>{errors.message}</p>}
                </div>

                <button onClick={handleSubmit}
                  style={{ width: "100%", background: "#e94560", color: "#fff", border: "none", borderRadius: 10, padding: "14px", fontWeight: 700, fontSize: 16, cursor: "pointer" }}
                  onMouseEnter={e => { e.target.style.background = "#c73652"; e.target.style.transform = "translateY(-1px)"; }}
                  onMouseLeave={e => { e.target.style.background = "#e94560"; e.target.style.transform = "translateY(0)"; }}
                >Send Message →</button>
              </>
            )}
          </div>
        </div>
      </section>

      {/* ── FOOTER WITH FULL-WIDTH MAP ── */}
      <footer style={{ background: "#1a1a2e", color: "#94a3b8" }}>

        {/* Full-width Map — edge to edge, no padding */}
        <div style={{ width: "100%", lineHeight: 0 }}>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d60818.12345678!2d74.5815!3d16.8524!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc123456%3A0xabc123!2sSangli%2C+Maharashtra!5e0!3m2!1sen!2sin!4v1234567890"
            width="100%"
            height="380"
            style={{ border: "none", display: "block", filter: "grayscale(15%) contrast(1.05)" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="English Raj Academy Location"
          />
        </div>

        {/* Red address bar below map */}
        <div style={{
          background: "#e94560", padding: "14px 32px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          flexWrap: "wrap", gap: 12,
        }}>
          <p style={{ margin: 0, color: "#fff", fontSize: 14, fontWeight: 500, display: "flex", alignItems: "center", gap: 8 }}>
            📍 English Raj Academy, Sangli, Maharashtra — 416416
          </p>
          <a
            href="https://maps.google.com/?q=English+Raj+Academy+Sangli"
            target="_blank" rel="noreferrer"
            style={{ background: "#fff", color: "#e94560", fontSize: 13, fontWeight: 700, padding: "8px 20px", borderRadius: 8, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 6 }}
          >Get Directions →</a>
        </div>

        {/* Footer Links */}
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "52px 32px 28px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 40, marginBottom: 40 }}>

            {/* Brand */}
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                <div style={{ width: 36, height: 36, background: "#e94560", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 17, color: "#fff" }}>E</div>
                <span style={{ fontWeight: 700, fontSize: 16, color: "#fff" }}>English Raj Academy</span>
              </div>
              <p style={{ fontSize: 13.5, lineHeight: 1.75, color: "#475569" }}>
                Sangli's leading spoken English and personality development institute. Building confident communicators since 2015.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h6 style={{ color: "#e2e8f0", fontSize: 13, fontWeight: 600, marginBottom: 14, letterSpacing: "0.04em", margin: "0 0 14px" }}>Quick Links</h6>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 9 }}>
                {["Home", "About Us", "Courses", "Contact"].map((l) => (
                  <li key={l}><a href="#" style={{ color: "#475569", fontSize: 13.5, textDecoration: "none" }}
                    onMouseEnter={e => (e.target.style.color = "#e94560")}
                    onMouseLeave={e => (e.target.style.color = "#475569")}
                  >{l}</a></li>
                ))}
              </ul>
            </div>

            {/* Courses */}
            <div>
              <h6 style={{ color: "#e2e8f0", fontSize: 13, fontWeight: 600, marginBottom: 14, letterSpacing: "0.04em", margin: "0 0 14px" }}>Courses</h6>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 9 }}>
                {["Spoken English", "Grammar Mastery", "Interview Prep", "All Courses"].map((l) => (
                  <li key={l}><a href="#" style={{ color: "#475569", fontSize: 13.5, textDecoration: "none" }}
                    onMouseEnter={e => (e.target.style.color = "#e94560")}
                    onMouseLeave={e => (e.target.style.color = "#475569")}
                  >{l}</a></li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h6 style={{ color: "#e2e8f0", fontSize: 13, fontWeight: 600, marginBottom: 14, letterSpacing: "0.04em", margin: "0 0 14px" }}>Contact</h6>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 9 }}>
                <li style={{ color: "#475569", fontSize: 13.5 }}>📞 +91 9999999999</li>
                <li style={{ color: "#475569", fontSize: 13.5 }}>✉️ info@academy.com</li>
                <li style={{ color: "#475569", fontSize: 13.5 }}>🕐 Mon–Sat: 9AM – 7PM</li>
              </ul>
            </div>

          </div>

          {/* Bottom bar */}
          <div style={{
            borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 24,
            display: "flex", alignItems: "center", justifyContent: "space-between",
            flexWrap: "wrap", gap: 8,
          }}>
            <p style={{ fontSize: 12.5, color: "#334155", margin: 0 }}>© 2026 English Raj Academy · Sangli · All Rights Reserved</p>
            <p style={{ fontSize: 12.5, color: "#334155", margin: 0 }}>Spoken English | Personality Development | Interview Training</p>
          </div>
        </div>

      </footer>

    </div>
  );
}