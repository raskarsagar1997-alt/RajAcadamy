import { useState, useEffect, useRef } from "react";

/* ── REVEAL HOOK ── */
function Reveal({ children, delay = 0, dir = "up" }) {
  const ref = useRef(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setV(true); obs.disconnect(); } }, { threshold: 0.12 });
    obs.observe(el); return () => obs.disconnect();
  }, []);
  const base = dir === "left" ? "dcRevL" : dir === "right" ? "dcRevR" : "dcRev";
  return (
    <div ref={ref} className={`${base}${v ? " dcVis" : ""}`} style={{ transitionDelay: delay + "s" }}>
      {children}
    </div>
  );
}

const courses = ["Spoken English", "English Grammar", "Personality Development", "Interview Preparation", "Public Speaking", "IELTS Preparation"];
const batches = ["Morning Batch (7 AM – 10 AM)", "Afternoon Batch (12 PM – 3 PM)", "Evening Batch (5 PM – 8 PM)", "Weekend Batch (Sat & Sun)"];
const benefits = [
  { icon: "🎯", title: "Free Demo Session", desc: "Attend one full class at zero cost — no strings attached." },
  { icon: "🗣️", title: "Live Speaking Practice", desc: "Real conversations with trainers and fellow students from day one." },
  { icon: "📊", title: "Speaking Assessment", desc: "Get an honest evaluation of your current English level." },
  { icon: "📋", title: "Personalised Plan", desc: "Walk away with a custom learning roadmap built just for you." },
  { icon: "💸", title: "Zero Registration Fee", desc: "The demo is completely free — no credit card, no commitment." },
  { icon: "🏆", title: "Expert Trainers", desc: "Learn from certified coaches with 10+ years of experience." },
];

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800;900&family=Inter:wght@400;500;600;700&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  .dc { font-family: 'Inter', sans-serif; color: #0f172a; background: #fff; overflow-x: hidden; }

  @keyframes dcFadeUp   { from { opacity:0; transform:translateY(32px); } to { opacity:1; transform:translateY(0); } }
  @keyframes dcFloat    { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-10px); } }
  @keyframes dcPulse    { 0%,100% { transform:scale(1); } 50% { transform:scale(1.06); } }
  @keyframes dcShimmer  { 0% { background-position:-200% 0; } 100% { background-position:200% 0; } }
  @keyframes dcSpin     { to { transform:rotate(360deg); } }

  .dcRev  { opacity:0; transform:translateY(28px);  transition:opacity .65s ease, transform .65s ease; }
  .dcRevL { opacity:0; transform:translateX(-28px); transition:opacity .65s ease, transform .65s ease; }
  .dcRevR { opacity:0; transform:translateX(28px);  transition:opacity .65s ease, transform .65s ease; }
  .dcVis  { opacity:1 !important; transform:none !important; }

  /* NAV */
  .dc-nav {
    position:fixed; top:0; left:0; right:0; z-index:100;
    padding:15px 0;
    background:rgba(15,23,42,0.93); backdrop-filter:blur(16px);
    border-bottom:1px solid rgba(255,255,255,0.06);
  }
  .dc-nav-inner { max-width:1160px; margin:0 auto; padding:0 24px; display:flex; align-items:center; justify-content:space-between; }
  .dc-brand { display:flex; align-items:center; gap:9px; font-family:'Playfair Display',serif; font-size:17px; font-weight:800; color:#fff; text-decoration:none; }
  .dc-brand-dot { width:8px; height:8px; border-radius:50%; background:#f59e0b; animation:dcPulse 2s infinite; }
  .dc-nav-pill { background:#f59e0b; color:#0f172a; font-weight:700; font-size:13px; padding:8px 18px; border-radius:8px; border:none; cursor:pointer; transition:background .2s, transform .15s; }
  .dc-nav-pill:hover { background:#fbbf24; transform:translateY(-1px); }

  /* HERO */
  .dc-hero {
    min-height:92vh; display:flex; align-items:center;
    background:linear-gradient(135deg,#0f172a 0%,#1a2744 55%,#0f172a 100%);
    padding:120px 0 80px; position:relative; overflow:hidden;
  }
  .dc-hero-glow1 { position:absolute;top:-80px;right:-80px;width:480px;height:480px;border-radius:50%;background:radial-gradient(circle,rgba(245,158,11,.13) 0%,transparent 70%);pointer-events:none; }
  .dc-hero-glow2 { position:absolute;bottom:-60px;left:-60px;width:360px;height:360px;border-radius:50%;background:radial-gradient(circle,rgba(99,102,241,.09) 0%,transparent 70%);pointer-events:none; }
  .dc-wrap { max-width:1160px; margin:0 auto; padding:0 24px; }
  .dc-hero-grid { display:grid; grid-template-columns:1fr 1fr; gap:64px; align-items:center; }

  .dc-badge { display:inline-flex; align-items:center; gap:8px; background:rgba(245,158,11,.13); border:1px solid rgba(245,158,11,.3); color:#fbbf24; font-size:13px; font-weight:500; padding:7px 16px; border-radius:50px; margin-bottom:26px; }
  .dc-badge-dot { width:6px;height:6px;border-radius:50%;background:#f59e0b;animation:dcPulse 1.8s infinite; }
  .dc-hero h1 { font-family:'Playfair Display',serif; font-size:clamp(36px,5vw,60px); font-weight:900; color:#fff; line-height:1.1; margin-bottom:20px; animation:dcFadeUp .9s .1s both; }
  .dc-hero h1 em { font-style:normal; color:#f59e0b; }
  .dc-hero-sub { font-size:17px; color:#94a3b8; line-height:1.8; margin-bottom:36px; max-width:460px; animation:dcFadeUp .9s .25s both; }
  .dc-hero-btns { display:flex; gap:14px; flex-wrap:wrap; animation:dcFadeUp .9s .4s both; }
  .dc-btn-gold { background:#f59e0b; color:#0f172a; font-weight:700; font-size:15px; padding:14px 30px; border-radius:10px; border:none; cursor:pointer; display:inline-flex; align-items:center; gap:8px; transition:all .2s; box-shadow:0 4px 20px rgba(245,158,11,.35); }
  .dc-btn-gold:hover { background:#fbbf24; transform:translateY(-2px); box-shadow:0 8px 28px rgba(245,158,11,.45); }
  .dc-btn-ghost { background:transparent; color:#fff; font-weight:500; font-size:15px; padding:14px 28px; border-radius:10px; border:1.5px solid rgba(255,255,255,.2); cursor:pointer; display:inline-flex; align-items:center; gap:8px; transition:all .2s; }
  .dc-btn-ghost:hover { border-color:rgba(255,255,255,.5); background:rgba(255,255,255,.05); }

  /* hero visual */
  .dc-hero-visual { position:relative; animation:dcFadeUp 1s .2s both; }
  .dc-hero-img { width:100%; height:420px; object-fit:cover; border-radius:22px; display:block; box-shadow:0 30px 80px rgba(0,0,0,.5); }
  .dc-hero-frame { position:absolute; inset:-10px; border-radius:26px; border:1.5px solid rgba(245,158,11,.2); pointer-events:none; }
  .dc-float-card { position:absolute; background:#fff; border-radius:14px; padding:13px 18px; box-shadow:0 12px 40px rgba(0,0,0,.2); display:flex; align-items:center; gap:10px; animation:dcFloat 4s ease-in-out infinite; }
  .dc-float-card.c1 { bottom:28px; left:-22px; }
  .dc-float-card.c2 { top:28px; right:-22px; animation-delay:2s; }
  .dc-float-icon { width:42px;height:42px;border-radius:10px;background:#fef3c7;display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0; }
  .dc-float-card strong { font-size:14px; font-weight:700; color:#0f172a; display:block; }
  .dc-float-card span { font-size:12px; color:#64748b; }
  .dc-float-card.c2 { background:#0f172a; }
  .dc-float-card.c2 strong { color:#fff; }
  .dc-float-card.c2 span { color:#94a3b8; }

  /* BENEFITS */
  .dc-benefits { padding:88px 0; background:#f8fafc; }
  .dc-pill { display:inline-block; background:#fef3c7; color:#b45309; font-size:11px; font-weight:700; padding:5px 14px; border-radius:50px; margin-bottom:14px; text-transform:uppercase; letter-spacing:.1em; }
  .dc-sh { text-align:center; margin-bottom:52px; }
  .dc-sh h2 { font-family:'Playfair Display',serif; font-size:clamp(26px,4vw,40px); font-weight:800; color:#0f172a; line-height:1.2; }
  .dc-sh p { font-size:16px; color:#64748b; margin-top:12px; max-width:500px; margin-left:auto; margin-right:auto; line-height:1.75; }
  .dc-ben-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:24px; }
  .dc-ben-card { background:#fff; border:1.5px solid #e2e8f0; border-radius:20px; padding:30px 26px; transition:all .3s; cursor:default; }
  .dc-ben-card:hover { box-shadow:0 14px 44px rgba(0,0,0,.09); transform:translateY(-6px); border-color:#f59e0b; }
  .dc-ben-icon { font-size:34px; margin-bottom:14px; display:block; transition:transform .3s; }
  .dc-ben-card:hover .dc-ben-icon { transform:scale(1.15) rotate(-5deg); }
  .dc-ben-card h4 { font-size:17px; font-weight:700; color:#0f172a; margin-bottom:8px; }
  .dc-ben-card p { font-size:14px; color:#64748b; line-height:1.75; }

  /* FORM SECTION */
  .dc-form-sec { padding:88px 0; }
  .dc-form-grid { display:grid; grid-template-columns:1.4fr 1fr; gap:40px; align-items:start; }

  /* form card */
  .dc-form-card { background:#fff; border:1.5px solid #e2e8f0; border-radius:24px; padding:44px 40px; box-shadow:0 12px 50px rgba(0,0,0,.07); }
  .dc-form-card h2 { font-family:'Playfair Display',serif; font-size:26px; font-weight:800; margin-bottom:6px; }
  .dc-form-card > p { color:#64748b; font-size:14px; margin-bottom:28px; }
  .dc-label { font-size:12px; font-weight:700; color:#475569; display:block; margin-bottom:6px; text-transform:uppercase; letter-spacing:.06em; }
  .dc-input {
    width:100%; padding:13px 15px; font-size:14.5px; font-family:'Inter',sans-serif;
    border:1.5px solid #e2e8f0; border-radius:10px; outline:none;
    color:#0f172a; background:#f8fafc; transition:all .2s; margin-bottom:0;
  }
  .dc-input:focus { border-color:#f59e0b; background:#fff; box-shadow:0 0 0 3px rgba(245,158,11,.12); }
  .dc-input::placeholder { color:#94a3b8; }
  .dc-input.err { border-color:#ef4444; }
  .dc-err { font-size:12px; color:#ef4444; margin-top:4px; }
  .dc-field { margin-bottom:18px; }
  .dc-row { display:grid; grid-template-columns:1fr 1fr; gap:16px; }
  .dc-submit {
    width:100%; background:linear-gradient(135deg,#f59e0b,#fbbf24);
    color:#0f172a; font-size:15px; font-weight:700; padding:15px;
    border-radius:12px; border:none; cursor:pointer; font-family:'Inter',sans-serif;
    margin-top:8px; transition:all .2s; letter-spacing:.03em;
    box-shadow:0 4px 20px rgba(245,158,11,.35);
  }
  .dc-submit:hover { transform:translateY(-2px); box-shadow:0 8px 30px rgba(245,158,11,.5); }

  /* info sidebar */
  .dc-sidebar { display:flex; flex-direction:column; gap:20px; }
  .dc-info-card { background:linear-gradient(135deg,#0f172a,#1e3a5f); border-radius:22px; padding:32px 28px; color:#fff; }
  .dc-info-card h3 { font-family:'Playfair Display',serif; font-size:20px; font-weight:800; margin-bottom:20px; }
  .dc-info-list { display:flex; flex-direction:column; gap:14px; }
  .dc-info-item { display:flex; align-items:flex-start; gap:12px; }
  .dc-info-dot { width:8px; height:8px; border-radius:50%; background:#f59e0b; flex-shrink:0; margin-top:6px; animation:dcPulse 2s infinite; }
  .dc-info-item p { font-size:14px; color:#cbd5e1; line-height:1.5; }
  .dc-contact-card { background:#f8fafc; border:1.5px solid #e2e8f0; border-radius:22px; padding:28px; }
  .dc-contact-card h4 { font-size:17px; font-weight:700; margin-bottom:16px; }
  .dc-contact-row { display:flex; align-items:center; gap:12px; margin-bottom:12px; }
  .dc-contact-icon { width:40px;height:40px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0; }
  .dc-contact-row p { font-size:14px; color:#334155; font-weight:500; margin:0; }
  .dc-contact-row small { font-size:12px; color:#94a3b8; display:block; }
  .dc-wa-btn { width:100%; background:#25d366; color:#fff; border:none; border-radius:10px; padding:12px; font-weight:700; font-size:14px; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:8px; margin-top:16px; transition:all .2s; }
  .dc-wa-btn:hover { background:#22c55e; transform:translateY(-1px); }

  /* CTA */
  .dc-cta { background:linear-gradient(135deg,#0f172a,#1a2744); padding:88px 24px; text-align:center; }
  .dc-cta h2 { font-family:'Playfair Display',serif; font-size:clamp(24px,4vw,38px); font-weight:800; color:#fff; margin-bottom:14px; }
  .dc-cta p { font-size:16px; color:#94a3b8; max-width:440px; margin:0 auto 32px; line-height:1.75; }
  .dc-cta-btns { display:flex; gap:14px; justify-content:center; flex-wrap:wrap; }

  /* FOOTER */
  .dc-footer { background:#0f172a; color:#475569; padding:40px 0 28px; text-align:center; border-top:1px solid rgba(255,255,255,.06); }
  .dc-footer-brand { display:flex; align-items:center; gap:8px; justify-content:center; margin-bottom:10px; }
  .dc-footer-logo { width:32px;height:32px;background:#f59e0b;border-radius:8px;display:flex;align-items:center;justify-content:center;font-family:'Playfair Display',serif;font-weight:800;font-size:16px;color:#0f172a; }
  .dc-footer-name { font-family:'Playfair Display',serif; font-size:16px; font-weight:700; color:#fff; }
  .dc-footer p { font-size:13px; margin-top:6px; }

  /* WHATSAPP FLOAT */
  .dc-wa-float { position:fixed;right:24px;bottom:24px;width:58px;height:58px;background:#25d366;color:#fff;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:26px;text-decoration:none;box-shadow:0 6px 28px rgba(37,211,102,.45);z-index:999;transition:transform .2s;animation:dcFloat 4s 1s ease-in-out infinite; }
  .dc-wa-float:hover { transform:scale(1.12); }

  /* SUCCESS */
  .dc-success { text-align:center; padding:40px 0; }
  .dc-success-icon { font-size:64px; margin-bottom:16px; animation:dcPulse 1s ease; }
  .dc-success h3 { font-family:'Playfair Display',serif; font-size:24px; font-weight:800; margin-bottom:10px; }
  .dc-success p { color:#64748b; font-size:15px; line-height:1.75; margin-bottom:6px; }
  .dc-success-again { margin-top:24px; background:#f59e0b; color:#0f172a; border:none; border-radius:10px; padding:12px 28px; font-weight:700; font-size:15px; cursor:pointer; transition:all .2s; }
  .dc-success-again:hover { background:#fbbf24; transform:translateY(-1px); }

  @media (max-width:900px) {
    .dc-hero-grid, .dc-form-grid { grid-template-columns:1fr; }
    .dc-ben-grid { grid-template-columns:repeat(2,1fr); }
    .dc-float-card { display:none; }
    .dc-form-card { padding:28px 22px; }
    .dc-row { grid-template-columns:1fr; }
  }
  @media (max-width:560px) {
    .dc-ben-grid { grid-template-columns:1fr; }
    .dc-hero { padding:100px 0 60px; }
  }
  @media (prefers-reduced-motion:reduce) {
    *, *::before, *::after { animation-duration:.01ms !important; transition-duration:.01ms !important; }
    .dcRev,.dcRevL,.dcRevR { opacity:1 !important; transform:none !important; }
  }
`;

export default function DemoClassPage() {
  const [form, setForm] = useState({ name:"", mobile:"", email:"", course:"", batch:"", message:"" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const upd = (f, v) => { setForm(p => ({...p, [f]:v})); setErrors(p => ({...p, [f]:""})); };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Full name is required";
    if (!form.mobile.trim()) e.mobile = "Mobile number is required";
    else if (!/^\d{10}$/.test(form.mobile)) e.mobile = "Enter a valid 10-digit number";
    if (form.email && !/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email";
    if (!form.course) e.course = "Please select a course";
    if (!form.batch) e.batch = "Please select a batch time";
    return e;
  };

  const submit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setSent(true);
  };

  const scrollToForm = () => document.getElementById("dc-form")?.scrollIntoView({ behavior:"smooth" });

  return (
    <>
      <style>{CSS}</style>
      <div className="dc">

        

        {/* HERO */}
        {/* <section className="dc-hero">
          <div className="dc-hero-glow1" /><div className="dc-hero-glow2" />
          <div className="dc-wrap">
            <div className="dc-hero-grid">
              <div>
                <div className="dc-badge"><span className="dc-badge-dot" /> 100% Free — No Commitment</div>
                <h1>Book Your <em>Free</em><br />Demo Class</h1>
                <p className="dc-hero-sub">
                  Experience our teaching style before you join. One free session — real practice, expert feedback, and a personalised learning plan.
                </p>
                <div className="dc-hero-btns">
                  <button className="dc-btn-gold" onClick={scrollToForm}>Reserve My Spot →</button>
                  <button className="dc-btn-ghost">▶ How It Works</button>
                </div>
              </div>
              <div className="dc-hero-visual">
                <img src="https://images.unsplash.com/photo-1543269865-cbf427effbad?w=700&q=80" alt="Demo class session" className="dc-hero-img" />
                <div className="dc-hero-frame" />
                <div className="dc-float-card c1">
                  <div className="dc-float-icon">🎓</div>
                  <div><strong>Free Session</strong><span>Zero registration fee</span></div>
                </div>
                <div className="dc-float-card c2">
                  <span style={{fontSize:22}}>⚡</span>
                  <div><strong>Same-Day Booking</strong><small>Seats fill up fast</small></div>
                </div>
              </div>
            </div>
          </div>
        </section> */}

        {/* BENEFITS */}
        <section className="dc-benefits">
          <div className="dc-wrap">
            <Reveal>
              <div className="dc-sh">
                <div className="dc-pill">What You Get</div>
                <h2>Everything in One Free Session</h2>
                <p>No catch. Just come, speak, and see the difference for yourself.</p>
              </div>
            </Reveal>
            <div className="dc-ben-grid">
              {benefits.map((b, i) => (
                <Reveal key={b.title} delay={i * 0.1}>
                  <div className="dc-ben-card">
                    <span className="dc-ben-icon">{b.icon}</span>
                    <h4>{b.title}</h4>
                    <p>{b.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* FORM SECTION */}
        <section className="dc-form-sec" id="dc-form">
          <div className="dc-wrap">
            <Reveal>
              <div className="dc-sh">
                <div className="dc-pill">Book Now</div>
                <h2>Reserve Your Free Seat</h2>
                <p>Takes less than 2 minutes. Our team will confirm within 24 hours.</p>
              </div>
            </Reveal>
            <div className="dc-form-grid">

              {/* FORM */}
              <Reveal dir="left">
                <div className="dc-form-card">
                  {sent ? (
                    <div className="dc-success">
                      <div className="dc-success-icon">🎉</div>
                      <h3>Demo Class Booked!</h3>
                      <p>Thank you, <strong>{form.name}</strong>!</p>
                      <p>We'll confirm your <strong>{form.batch}</strong> slot on <strong>{form.mobile}</strong> within 24 hours.</p>
                      <p style={{marginTop:8, fontSize:14, color:"#94a3b8"}}>Selected course: <strong>{form.course}</strong></p>
                      <button className="dc-success-again" onClick={() => { setForm({name:"",mobile:"",email:"",course:"",batch:"",message:""}); setSent(false); }}>
                        Book Another
                      </button>
                    </div>
                  ) : (
                    <>
                      <h2>Demo Registration</h2>
                      <p>Fill in your details to secure your free seat.</p>

                      <div className="dc-row">
                        <div className="dc-field">
                          <label className="dc-label">Full Name *</label>
                          <input className={`dc-input${errors.name?" err":""}`} placeholder="Your full name" value={form.name} onChange={e => upd("name", e.target.value)} />
                          {errors.name && <p className="dc-err">{errors.name}</p>}
                        </div>
                        <div className="dc-field">
                          <label className="dc-label">Mobile *</label>
                          <input className={`dc-input${errors.mobile?" err":""}`} placeholder="10-digit number" maxLength={10} value={form.mobile} onChange={e => upd("mobile", e.target.value)} />
                          {errors.mobile && <p className="dc-err">{errors.mobile}</p>}
                        </div>
                      </div>

                      <div className="dc-field">
                        <label className="dc-label">Email (optional)</label>
                        <input className={`dc-input${errors.email?" err":""}`} placeholder="you@example.com" value={form.email} onChange={e => upd("email", e.target.value)} />
                        {errors.email && <p className="dc-err">{errors.email}</p>}
                      </div>

                      <div className="dc-row">
                        <div className="dc-field">
                          <label className="dc-label">Course *</label>
                          <select className={`dc-input${errors.course?" err":""}`} value={form.course} onChange={e => upd("course", e.target.value)}>
                            <option value="">Select course</option>
                            {courses.map(c => <option key={c}>{c}</option>)}
                          </select>
                          {errors.course && <p className="dc-err">{errors.course}</p>}
                        </div>
                        <div className="dc-field">
                          <label className="dc-label">Batch Time *</label>
                          <select className={`dc-input${errors.batch?" err":""}`} value={form.batch} onChange={e => upd("batch", e.target.value)}>
                            <option value="">Select batch</option>
                            {batches.map(b => <option key={b}>{b}</option>)}
                          </select>
                          {errors.batch && <p className="dc-err">{errors.batch}</p>}
                        </div>
                      </div>

                      <div className="dc-field">
                        <label className="dc-label">Message (optional)</label>
                        <textarea className="dc-input" rows={3} placeholder="Any questions or specific goals?" value={form.message} onChange={e => upd("message", e.target.value)} style={{resize:"vertical"}} />
                      </div>

                      <button className="dc-submit" onClick={submit}>🚀 Book My Free Demo Class</button>
                    </>
                  )}
                </div>
              </Reveal>

              {/* SIDEBAR */}
              <Reveal dir="right" delay={0.1}>
                <div className="dc-sidebar">
                  <div className="dc-info-card">
                    <h3>Why Attend the Demo?</h3>
                    <div className="dc-info-list">
                      {["See Raj Sir's teaching style live before committing.", "Get honest feedback on your current speaking level.", "Ask questions and clear all doubts directly.", "Meet fellow students and experience the group energy.", "Walk away with a free personalised learning roadmap."].map((t, i) => (
                        <div key={i} className="dc-info-item">
                          <div className="dc-info-dot" style={{animationDelay: i*0.3+"s"}} />
                          <p>{t}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="dc-contact-card">
                    <h4>Need Help Booking?</h4>
                    {[
                      { icon:"📞", bg:"#eff6ff", label:"Call Us", value:"+91 9999999999" },
                      { icon:"📍", bg:"#f0fdf4", label:"Location", value:"Sangli, Maharashtra" },
                      { icon:"🕐", bg:"#fef3c7", label:"Hours", value:"Mon–Sat: 9AM–7PM" },
                    ].map((c, i) => (
                      <div key={i} className="dc-contact-row">
                        <div className="dc-contact-icon" style={{background:c.bg}}>{c.icon}</div>
                        <div><small>{c.label}</small><p>{c.value}</p></div>
                      </div>
                    ))}
                    <button className="dc-wa-btn">💬 Chat on WhatsApp</button>
                  </div>
                </div>
              </Reveal>

            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="dc-cta">
          <Reveal>
            <h2>Seats Are Limited — Book Today</h2>
            <p>Every batch fills up within days. Reserve your free demo seat now before it's gone.</p>
            <div className="dc-cta-btns">
              {/* <button className="dc-btn-gold" onClick={scrollToForm}>Reserve My Free Seat →</button>
              <a href="https://wa.me/919999999999" target="_blank" rel="noreferrer">
                <button className="dc-btn-ghost">💬 WhatsApp Us</button>
              </a> */}
            </div>
          </Reveal>
        </section>

        {/* FOOTER */}
        {/* <footer className="dc-footer">
          <div className="dc-footer-brand">
            <div className="dc-footer-logo">E</div>
            <span className="dc-footer-name">English Raj Academy</span>
          </div>
          <p>Spoken English · Personality Development · Interview Training</p>
          <p style={{marginTop:12}}>© 2026 All Rights Reserved · Sangli, Maharashtra</p>
        </footer> */}

        {/* WHATSAPP FLOAT */}
        <a href="https://wa.me/919999999999" target="_blank" rel="noreferrer" className="dc-wa-float" aria-label="WhatsApp">💬</a>

      </div>
    </>
  );
  
}

