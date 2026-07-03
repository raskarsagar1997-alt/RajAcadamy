import { useState } from "react";

const courses = [
  "Spoken English",
  "Grammar Mastery",
  "Advanced Spoken English",
  "Interview Preparation",
  "Personality Development",
  "Public Speaking",
  "IELTS Preparation",
];

const steps = ["Personal Info", "Course & Message", "Confirm"];

export default function AdmissionPage() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", mobile: "", email: "", course: "", message: "" });
  const [errors, setErrors] = useState({});

  const update = (field, val) => {
    setForm(f => ({ ...f, [field]: val }));
    setErrors(e => ({ ...e, [field]: "" }));
  };

  const validateStep = () => {
    const e = {};
    if (step === 0) {
      if (!form.name.trim()) e.name = "Name is required";
      if (!form.mobile.trim()) e.mobile = "Mobile is required";
      else if (!/^\d{10}$/.test(form.mobile)) e.mobile = "Enter a valid 10-digit number";
      if (form.email && !/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email";
    }
    if (step === 1) {
      if (!form.course) e.course = "Please select a course";
    }
    return e;
  };

  const next = () => {
    const e = validateStep();
    if (Object.keys(e).length) { setErrors(e); return; }
    setStep(s => s + 1);
  };

  const inputStyle = (field) => ({
    width: "100%", padding: "13px 14px", borderRadius: 9, fontSize: 15,
    border: errors[field] ? "1.5px solid #e94560" : "1.5px solid #ddd",
    outline: "none", boxSizing: "border-box", fontFamily: "inherit",
    background: "#fff", color: "#1a1a2e",
  });

  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", color: "#1a1a2e" }}>

      {/* Hero */}

      
      <section
  style={{
    backgroundImage: `
      linear-gradient(
        rgba(26,26,46,0.82),
        rgba(15,52,96,0.85)
      ),
      url("https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1600")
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
          }}>Admissions Open</span>
          <h1 style={{ fontSize: "clamp(1.8rem, 5vw, 3rem)", fontWeight: 800, margin: "0 0 14px" }}>
            Start Your <span style={{ color: "#e94560" }}>Journey</span>
          </h1>
          <p style={{ fontSize: 17, opacity: 0.8, maxWidth: 480, margin: "0 auto" }}>
            Fill the form below and our team will contact you within 24 hours.
          </p>
        </div>
        <div style={{ position: "absolute", top: -60, right: -60, width: 280, height: 280, borderRadius: "50%", border: "1px solid rgba(233,69,96,0.15)" }} />
        <div style={{ position: "absolute", bottom: -70, left: -40, width: 220, height: 220, borderRadius: "50%", border: "1px solid rgba(255,255,255,0.08)" }} />
      </section>

      {/* Main */}
      <section style={{ background: "#f8f9fc", padding: "64px 24px", minHeight: "60vh" }}>
        <div style={{ maxWidth: 540, margin: "0 auto" }}>

          {/* Stepper */}
          {!submitted && (
            <div style={{ display: "flex", alignItems: "center", marginBottom: 36 }}>
              {steps.map((label, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", flex: i < steps.length - 1 ? 1 : 0 }}>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: "50%", display: "flex",
                      alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 14,
                      background: i <= step ? "#e94560" : "#e0e0e0",
                      color: i <= step ? "#fff" : "#999",
                      transition: "background 0.3s",
                    }}>
                      {i < step ? "✓" : i + 1}
                    </div>
                    <span style={{ fontSize: 11, fontWeight: 600, color: i === step ? "#e94560" : "#aaa", whiteSpace: "nowrap" }}>
                      {label}
                    </span>
                  </div>
                  {i < steps.length - 1 && (
                    <div style={{
                      flex: 1, height: 2, margin: "0 8px", marginBottom: 20,
                      background: i < step ? "#e94560" : "#e0e0e0", transition: "background 0.3s",
                    }} />
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Card */}
          <div style={{
            background: "#fff", borderRadius: 18, padding: "36px 32px",
            boxShadow: "0 8px 40px rgba(0,0,0,0.09)", border: "1.5px solid #f0f0f0",
          }}>
            {submitted ? (
              <div style={{ textAlign: "center", padding: "40px 0" }}>
                <div style={{ fontSize: 64, marginBottom: 16 }}>🎉</div>
                <h3 style={{ fontSize: "1.5rem", fontWeight: 800, marginBottom: 8 }}>
                  Application Submitted!
                </h3>
                <p style={{ color: "#666", fontSize: 15, marginBottom: 8 }}>
                  Thank you, <strong>{form.name}</strong>!
                </p>
                <p style={{ color: "#888", fontSize: 14, marginBottom: 28 }}>
                  We've received your application for <strong>{form.course}</strong>. Our team will contact you on <strong>{form.mobile}</strong> within 24 hours.
                </p>
                <button
                  onClick={() => { setForm({ name: "", mobile: "", email: "", course: "", message: "" }); setStep(0); setSubmitted(false); }}
                  style={{
                    background: "#e94560", color: "#fff", border: "none",
                    borderRadius: 9, padding: "13px 32px", fontWeight: 700,
                    fontSize: 15, cursor: "pointer",
                  }}
                >
                  Apply Again
                </button>
              </div>
            ) : (
              <>
                {/* Step 0 */}
                {step === 0 && (
                  <div>
                    <h2 style={{ fontSize: "1.3rem", fontWeight: 800, marginBottom: 6 }}>Personal Information</h2>
                    <p style={{ color: "#999", fontSize: 14, marginBottom: 24 }}>Tell us a bit about yourself</p>

                    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                      <div>
                        <label style={{ fontSize: 13, fontWeight: 700, color: "#444", display: "block", marginBottom: 6 }}>Full Name *</label>
                        <input value={form.name} onChange={e => update("name", e.target.value)} placeholder="Your full name" style={inputStyle("name")} />
                        {errors.name && <p style={{ color: "#e94560", fontSize: 12, margin: "4px 0 0" }}>{errors.name}</p>}
                      </div>
                      <div>
                        <label style={{ fontSize: 13, fontWeight: 700, color: "#444", display: "block", marginBottom: 6 }}>Mobile Number *</label>
                        <input value={form.mobile} onChange={e => update("mobile", e.target.value)} placeholder="10-digit mobile number" maxLength={10} style={inputStyle("mobile")} />
                        {errors.mobile && <p style={{ color: "#e94560", fontSize: 12, margin: "4px 0 0" }}>{errors.mobile}</p>}
                      </div>
                      <div>
                        <label style={{ fontSize: 13, fontWeight: 700, color: "#444", display: "block", marginBottom: 6 }}>Email (optional)</label>
                        <input value={form.email} onChange={e => update("email", e.target.value)} placeholder="you@example.com" style={inputStyle("email")} />
                        {errors.email && <p style={{ color: "#e94560", fontSize: 12, margin: "4px 0 0" }}>{errors.email}</p>}
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 1 */}
                {step === 1 && (
                  <div>
                    <h2 style={{ fontSize: "1.3rem", fontWeight: 800, marginBottom: 6 }}>Select Your Course</h2>
                    <p style={{ color: "#999", fontSize: 14, marginBottom: 24 }}>Choose the course you'd like to join</p>

                    <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
                      {courses.map((c, i) => (
                        <div
                          key={i}
                          onClick={() => update("course", c)}
                          style={{
                            padding: "13px 16px", borderRadius: 10, cursor: "pointer",
                            border: form.course === c ? "2px solid #e94560" : "1.5px solid #ddd",
                            background: form.course === c ? "#fff5f7" : "#fff",
                            display: "flex", alignItems: "center", justifyContent: "space-between",
                            fontWeight: form.course === c ? 700 : 500,
                            color: form.course === c ? "#e94560" : "#333",
                            transition: "all 0.2s", fontSize: 14,
                          }}
                        >
                          {c}
                          {form.course === c && <span style={{ color: "#e94560" }}>✓</span>}
                        </div>
                      ))}
                    </div>
                    {errors.course && <p style={{ color: "#e94560", fontSize: 12, margin: "0 0 8px" }}>{errors.course}</p>}

                    <div>
                      <label style={{ fontSize: 13, fontWeight: 700, color: "#444", display: "block", marginBottom: 6 }}>Message (optional)</label>
                      <textarea
                        rows={3} value={form.message}
                        onChange={e => update("message", e.target.value)}
                        placeholder="Any questions or special requirements..."
                        style={{ ...inputStyle("message"), resize: "vertical" }}
                      />
                    </div>
                  </div>
                )}

                {/* Step 2 — Confirm */}
                {step === 2 && (
                  <div>
                    <h2 style={{ fontSize: "1.3rem", fontWeight: 800, marginBottom: 6 }}>Confirm Your Details</h2>
                    <p style={{ color: "#999", fontSize: 14, marginBottom: 24 }}>Review before submitting</p>

                    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                      {[
                        ["👤 Name", form.name],
                        ["📞 Mobile", form.mobile],
                        ["✉️ Email", form.email || "—"],
                        ["📚 Course", form.course],
                        ["💬 Message", form.message || "—"],
                      ].map(([label, value], i) => (
                        <div key={i} style={{
                          display: "flex", justifyContent: "space-between",
                          padding: "12px 16px", background: "#f8f9fc",
                          borderRadius: 10, fontSize: 14, gap: 12,
                        }}>
                          <span style={{ color: "#888", fontWeight: 600, whiteSpace: "nowrap" }}>{label}</span>
                          <span style={{ fontWeight: 700, color: "#1a1a2e", textAlign: "right" }}>{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Navigation buttons */}
                <div style={{ display: "flex", gap: 12, marginTop: 28 }}>
                  {step > 0 && (
                    <button
                      onClick={() => setStep(s => s - 1)}
                      style={{
                        flex: 1, padding: "13px", borderRadius: 9, fontSize: 15,
                        fontWeight: 700, cursor: "pointer",
                        border: "1.5px solid #1a1a2e", background: "transparent", color: "#1a1a2e",
                      }}
                    >
                      ← Back
                    </button>
                  )}
                  <button
                    onClick={step < 2 ? next : () => setSubmitted(true)}
                    style={{
                      flex: 2, padding: "13px", borderRadius: 9, fontSize: 15,
                      fontWeight: 700, cursor: "pointer", border: "none",
                      background: "#e94560", color: "#fff",
                    }}
                  >
                    {step === 2 ? "🚀 Submit Application" : "Continue →"}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{
        background: "linear-gradient(135deg, #1a1a2e, #0f3460)",
        color: "#fff", padding: "56px 24px", textAlign: "center",
      }}>
        <h2 style={{ fontSize: "clamp(1.3rem, 3vw, 1.8rem)", fontWeight: 800, marginBottom: 10 }}>
          Have Questions Before Enrolling?
        </h2>
        <p style={{ fontSize: 15, opacity: 0.8, maxWidth: 400, margin: "0 auto 28px" }}>
          Call us or drop a message — we're happy to help you choose the right course.
        </p>
        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
          <button style={{
            background: "#e94560", color: "#fff", border: "none",
            padding: "13px 30px", borderRadius: 8, fontWeight: 700, fontSize: 15, cursor: "pointer",
          }}>📞 Call Us</button>
          <button style={{
            background: "transparent", color: "#fff", border: "1.5px solid rgba(255,255,255,0.4)",
            padding: "13px 30px", borderRadius: 8, fontWeight: 700, fontSize: 15, cursor: "pointer",
          }}>💬 WhatsApp</button>
        </div>
      </section>

    </div>
  );
}