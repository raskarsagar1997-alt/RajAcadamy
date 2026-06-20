import { useState, useEffect, useRef } from "react";

/* ── REVEAL ── */
function Reveal({ children, delay = 0, dir = "up" }) {
  const ref = useRef(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setV(true); obs.disconnect(); } }, { threshold: 0.12 });
    obs.observe(el); return () => obs.disconnect();
  }, []);
  const base = dir === "left" ? "cpRevL" : dir === "right" ? "cpRevR" : "cpRev";
  return (
    <div ref={ref} className={`${base}${v ? " cpVis" : ""}`} style={{ transitionDelay: delay + "s" }}>
      {children}
    </div>
  );
}

const courses = ["Spoken English","English Grammar","Interview Preparation","Personality Development","Public Speaking","IELTS Preparation","Not Sure Yet"];
const goals   = ["Job Interview Preparation","Improve Spoken English","Study Abroad","Personality Development","Public Speaking","Career Growth","Other"];

const benefits = [
  { icon:"🎯", title:"One-on-One Guidance", desc:"A dedicated counsellor listens to your goals and gives advice tailored only to you — no generic scripts." },
  { icon:"📚", title:"Course Recommendation", desc:"We match you to the right course based on your current level, schedule, and ambitions." },
  { icon:"🗺️", title:"Learning Roadmap", desc:"Leave with a clear, step-by-step plan showing exactly what to study and when." },
  { icon:"💼", title:"Career Planning", desc:"Understand how each course connects to job interviews, promotions, or study abroad goals." },
  { icon:"🕐", title:"Batch Selection Help", desc:"We'll find a batch time that fits perfectly into your daily routine." },
  { icon:"💸", title:"Fee & Scholarship Info", desc:"Get transparent pricing, instalment options, and any available scholarship details upfront." },
];

const process = [
  { num:"01", title:"Fill the Form", desc:"Share your name, mobile, and goals in under 2 minutes." },
  { num:"02", title:"We Call You", desc:"A counsellor contacts you within 24 hours to schedule your session." },
  { num:"03", title:"Free Session", desc:"30-minute personal guidance call — completely free, no pressure." },
  { num:"04", title:"Start Learning", desc:"Choose your course and batch and begin your transformation." },
];

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800;900&family=Inter:wght@400;500;600;700&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  .cp { font-family: 'Inter', sans-serif; color: #0f172a; background: #fff; overflow-x: hidden; }

  @keyframes cpFadeUp  { from { opacity:0; transform:translateY(32px); } to { opacity:1; transform:translateY(0); } }
  @keyframes cpFloat   { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-10px); } }
  @keyframes cpPulse   { 0%,100% { transform:scale(1); } 50% { transform:scale(1.08); } }
  @keyframes cpSpin    { to { transform:rotate(360deg); } }
  @keyframes cpGlow    { 0%,100% { box-shadow:0 0 20px rgba(245,158,11,.3); } 50% { box-shadow:0 0 40px rgba(245,158,11,.6); } }

  .cpRev  { opacity:0; transform:translateY(28px);  transition:opacity .65s ease, transform .65s ease; }
  .cpRevL { opacity:0; transform:translateX(-28px); transition:opacity .65s ease, transform .65s ease; }
  .cpRevR { opacity:0; transform:translateX(28px);  transition:opacity .65s ease, transform .65s ease; }
  .cpVis  { opacity:1 !important; transform:none !important; }

  /* NAV */
  .cp-nav { position:fixed;top:0;left:0;right:0;z-index:100;padding:15px 0;background:rgba(15,23,42,.93);backdrop-filter:blur(16px);border-bottom:1px solid rgba(255,255,255,.06); }
  .cp-nav-inner { max-width:1160px;margin:0 auto;padding:0 24px;display:flex;align-items:center;justify-content:space-between; }
  .cp-brand { display:flex;align-items:center;gap:9px;font-family:'Playfair Display',serif;font-size:17px;font-weight:800;color:#fff;text-decoration:none; }
  .cp-brand-dot { width:8px;height:8px;border-radius:50%;background:#f59e0b;animation:cpPulse 2s infinite; }
  .cp-nav-btn { background:#e94560;color:#fff;font-weight:700;font-size:13px;padding:9px 20px;border-radius:8px;border:none;cursor:pointer;transition:all .2s; }
  .cp-nav-btn:hover { background:#c73652;transform:translateY(-1px); }

  /* HERO */
  .cp-hero { min-height:90vh;display:flex;align-items:center;background:linear-gradient(135deg,#0f172a 0%,#1a2744 55%,#0f172a 100%);padding:120px 0 80px;position:relative;overflow:hidden; }
  .cp-hero-glow1 { position:absolute;top:-80px;right:-80px;width:500px;height:500px;border-radius:50%;background:radial-gradient(circle,rgba(233,69,96,.12) 0%,transparent 70%);pointer-events:none; }
  .cp-hero-glow2 { position:absolute;bottom:-60px;left:-60px;width:380px;height:380px;border-radius:50%;background:radial-gradient(circle,rgba(245,158,11,.1) 0%,transparent 70%);pointer-events:none; }
  .cp-wrap { max-width:1160px;margin:0 auto;padding:0 24px; }
  .cp-hero-grid { display:grid;grid-template-columns:1fr 1fr;gap:64px;align-items:center; }

  .cp-badge { display:inline-flex;align-items:center;gap:8px;background:rgba(233,69,96,.14);border:1px solid rgba(233,69,96,.3);color:#fca5a5;font-size:13px;font-weight:500;padding:7px 16px;border-radius:50px;margin-bottom:26px; }
  .cp-badge-dot { width:6px;height:6px;border-radius:50%;background:#e94560;animation:cpPulse 1.8s infinite; }
  .cp-hero h1 { font-family:'Playfair Display',serif;font-size:clamp(36px,5vw,60px);font-weight:900;color:#fff;line-height:1.1;margin-bottom:20px;animation:cpFadeUp .9s .1s both; }
  .cp-hero h1 em { font-style:normal;color:#f59e0b; }
  .cp-hero-sub { font-size:17px;color:#94a3b8;line-height:1.8;margin-bottom:36px;max-width:460px;animation:cpFadeUp .9s .25s both; }
  .cp-hero-btns { display:flex;gap:14px;flex-wrap:wrap;animation:cpFadeUp .9s .4s both; }
  .cp-btn-red { background:#e94560;color:#fff;font-weight:700;font-size:15px;padding:14px 30px;border-radius:10px;border:none;cursor:pointer;display:inline-flex;align-items:center;gap:8px;transition:all .2s;box-shadow:0 4px 20px rgba(233,69,96,.35); }
  .cp-btn-red:hover { background:#c73652;transform:translateY(-2px);box-shadow:0 8px 28px rgba(233,69,96,.5); }
  .cp-btn-ghost { background:transparent;color:#fff;font-weight:500;font-size:15px;padding:14px 28px;border-radius:10px;border:1.5px solid rgba(255,255,255,.2);cursor:pointer;display:inline-flex;align-items:center;gap:8px;transition:all .2s; }
  .cp-btn-ghost:hover { border-color:rgba(255,255,255,.5);background:rgba(255,255,255,.05); }

  /* hero visual */
  .cp-hero-right { position:relative;animation:cpFadeUp 1s .2s both; }
  .cp-hero-img { width:100%;height:420px;object-fit:cover;border-radius:22px;display:block;box-shadow:0 30px 80px rgba(0,0,0,.5); }
  .cp-hero-frame { position:absolute;inset:-10px;border-radius:26px;border:1.5px solid rgba(233,69,96,.2);pointer-events:none; }
  .cp-float { position:absolute;background:#fff;border-radius:14px;padding:13px 18px;box-shadow:0 12px 40px rgba(0,0,0,.2);display:flex;align-items:center;gap:10px; }
  .cp-float.f1 { bottom:28px;left:-22px;animation:cpFloat 4s ease-in-out infinite; }
  .cp-float.f2 { top:28px;right:-22px;background:#0f172a;animation:cpFloat 4s 2s ease-in-out infinite; }
  .cp-float-ico { width:42px;height:42px;border-radius:10px;background:#fef3c7;display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0; }
  .cp-float strong { font-size:14px;font-weight:700;color:#0f172a;display:block; }
  .cp-float span { font-size:12px;color:#64748b; }
  .cp-float.f2 strong { color:#fff; }
  .cp-float.f2 span { color:#94a3b8; }

  /* PROCESS */
  .cp-process { padding:88px 0;background:#f8fafc; }
  .cp-pill { display:inline-block;background:#fef3c7;color:#b45309;font-size:11px;font-weight:700;padding:5px 14px;border-radius:50px;margin-bottom:14px;text-transform:uppercase;letter-spacing:.1em; }
  .cp-pill.red { background:#fff1f2;color:#be123c; }
  .cp-sh { text-align:center;margin-bottom:52px; }
  .cp-sh h2 { font-family:'Playfair Display',serif;font-size:clamp(26px,4vw,40px);font-weight:800;color:#0f172a;line-height:1.2; }
  .cp-sh p { font-size:16px;color:#64748b;margin-top:12px;max-width:500px;margin-left:auto;margin-right:auto;line-height:1.75; }
  .cp-proc-grid { display:grid;grid-template-columns:repeat(4,1fr);gap:24px; }
  .cp-proc-card { background:#fff;border:1.5px solid #e2e8f0;border-radius:20px;padding:30px 24px;text-align:center;transition:all .3s;position:relative; }
  .cp-proc-card:hover { box-shadow:0 14px 44px rgba(0,0,0,.09);transform:translateY(-6px);border-color:#e94560; }
  .cp-proc-num { font-family:'Playfair Display',serif;font-size:42px;font-weight:900;color:#f0f4f8;line-height:1;margin-bottom:12px;transition:color .3s; }
  .cp-proc-card:hover .cp-proc-num { color:#fde8ec; }
  .cp-proc-ico { width:52px;height:52px;border-radius:14px;background:#fff1f2;display:flex;align-items:center;justify-content:center;margin:0 auto 14px;font-size:22px;transition:transform .3s; }
  .cp-proc-card:hover .cp-proc-ico { transform:scale(1.1) rotate(-5deg); }
  .cp-proc-card h4 { font-size:16px;font-weight:700;color:#0f172a;margin-bottom:8px; }
  .cp-proc-card p { font-size:13.5px;color:#64748b;line-height:1.7; }
  .cp-proc-connector { position:absolute;top:50px;right:-16px;width:32px;height:2px;background:#e2e8f0;z-index:1; }

  /* BENEFITS */
  .cp-benefits { padding:88px 0; }
  .cp-ben-grid { display:grid;grid-template-columns:repeat(3,1fr);gap:24px; }
  .cp-ben-card { background:#fff;border:1.5px solid #e2e8f0;border-radius:20px;padding:30px 26px;transition:all .3s; }
  .cp-ben-card:hover { box-shadow:0 14px 44px rgba(0,0,0,.09);transform:translateY(-6px);border-color:#e94560; }
  .cp-ben-icon { font-size:34px;margin-bottom:14px;display:block;transition:transform .3s; }
  .cp-ben-card:hover .cp-ben-icon { transform:scale(1.15) rotate(-5deg); }
  .cp-ben-card h4 { font-size:17px;font-weight:700;color:#0f172a;margin-bottom:8px; }
  .cp-ben-card p { font-size:14px;color:#64748b;line-height:1.75; }

  /* FORM SECTION */
  .cp-form-sec { padding:88px 0;background:#f8fafc; }
  .cp-form-grid { display:grid;grid-template-columns:1.4fr 1fr;gap:40px;align-items:start; }

  /* form card */
  .cp-form-card { background:#fff;border:1.5px solid #e2e8f0;border-radius:24px;padding:44px 40px;box-shadow:0 12px 50px rgba(0,0,0,.07); }
  .cp-form-card h2 { font-family:'Playfair Display',serif;font-size:26px;font-weight:800;margin-bottom:6px; }
  .cp-form-card > p { color:#64748b;font-size:14px;margin-bottom:28px; }
  .cp-label { font-size:12px;font-weight:700;color:#475569;display:block;margin-bottom:6px;text-transform:uppercase;letter-spacing:.06em; }
  .cp-input { width:100%;padding:13px 15px;font-size:14.5px;font-family:'Inter',sans-serif;border:1.5px solid #e2e8f0;border-radius:10px;outline:none;color:#0f172a;background:#f8fafc;transition:all .2s; }
  .cp-input:focus { border-color:#e94560;background:#fff;box-shadow:0 0 0 3px rgba(233,69,96,.1); }
  .cp-input::placeholder { color:#94a3b8; }
  .cp-input.err { border-color:#ef4444; }
  .cp-err { font-size:12px;color:#ef4444;margin-top:4px; }
  .cp-field { margin-bottom:18px; }
  .cp-row { display:grid;grid-template-columns:1fr 1fr;gap:16px; }
  .cp-submit { width:100%;background:#e94560;color:#fff;font-size:15px;font-weight:700;padding:15px;border-radius:12px;border:none;cursor:pointer;font-family:'Inter',sans-serif;margin-top:8px;transition:all .2s;letter-spacing:.03em;box-shadow:0 4px 20px rgba(233,69,96,.35); }
  .cp-submit:hover { background:#c73652;transform:translateY(-2px);box-shadow:0 8px 30px rgba(233,69,96,.5); }

  /* sidebar */
  .cp-sidebar { display:flex;flex-direction:column;gap:20px; }
  .cp-info-card { background:linear-gradient(135deg,#0f172a,#1a2744);border-radius:22px;padding:32px 28px;color:#fff; }
  .cp-info-card h3 { font-family:'Playfair Display',serif;font-size:19px;font-weight:800;margin-bottom:20px; }
  .cp-info-list { display:flex;flex-direction:column;gap:13px; }
  .cp-info-item { display:flex;align-items:flex-start;gap:12px; }
  .cp-info-dot { width:8px;height:8px;border-radius:50%;background:#e94560;flex-shrink:0;margin-top:6px;animation:cpPulse 2s infinite; }
  .cp-info-item p { font-size:14px;color:#cbd5e1;line-height:1.6; }
  .cp-contact-card { background:#fff;border:1.5px solid #e2e8f0;border-radius:22px;padding:28px; }
  .cp-contact-card h4 { font-size:17px;font-weight:700;margin-bottom:16px; }
  .cp-crow { display:flex;align-items:center;gap:12px;margin-bottom:13px; }
  .cp-cico { width:40px;height:40px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0; }
  .cp-crow p { font-size:14px;color:#334155;font-weight:500;margin:0; }
  .cp-crow small { font-size:12px;color:#94a3b8;display:block; }
  .cp-wa-btn { width:100%;background:#25d366;color:#fff;border:none;border-radius:10px;padding:12px;font-weight:700;font-size:14px;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;margin-top:16px;transition:all .2s; }
  .cp-wa-btn:hover { background:#22c55e;transform:translateY(-1px); }

  /* CTA */
  .cp-cta { background:linear-gradient(135deg,#0f172a,#1a2744);padding:88px 24px;text-align:center; }
  .cp-cta h2 { font-family:'Playfair Display',serif;font-size:clamp(24px,4vw,38px);font-weight:800;color:#fff;margin-bottom:14px; }
  .cp-cta p { font-size:16px;color:#94a3b8;max-width:440px;margin:0 auto 32px;line-height:1.75; }
  .cp-cta-btns { display:flex;gap:14px;justify-content:center;flex-wrap:wrap; }

  /* FOOTER */
  .cp-footer { background:#0f172a;color:#475569;padding:40px 0 28px;text-align:center;border-top:1px solid rgba(255,255,255,.06); }
  .cp-footer-brand { display:flex;align-items:center;gap:8px;justify-content:center;margin-bottom:10px; }
  .cp-footer-logo { width:32px;height:32px;background:#e94560;border-radius:8px;display:flex;align-items:center;justify-content:center;font-family:'Playfair Display',serif;font-weight:800;font-size:16px;color:#fff; }
  .cp-footer-name { font-family:'Playfair Display',serif;font-size:16px;font-weight:700;color:#fff; }
  .cp-footer p { font-size:13px;margin-top:6px; }

  /* WHATSAPP */
  .cp-wa-float { position:fixed;right:24px;bottom:24px;width:58px;height:58px;background:#25d366;color:#fff;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:26px;text-decoration:none;box-shadow:0 6px 28px rgba(37,211,102,.45);z-index:999;transition:transform .2s;animation:cpFloat 4s 1s ease-in-out infinite; }
  .cp-wa-float:hover { transform:scale(1.12); }

  /* SUCCESS */
  .cp-success { text-align:center;padding:40px 0; }
  .cp-success-icon { font-size:64px;margin-bottom:16px;animation:cpPulse 1s ease; }
  .cp-success h3 { font-family:'Playfair Display',serif;font-size:24px;font-weight:800;margin-bottom:10px; }
  .cp-success p { color:#64748b;font-size:15px;line-height:1.75;margin-bottom:4px; }
  .cp-success-again { margin-top:24px;background:#e94560;color:#fff;border:none;border-radius:10px;padding:12px 28px;font-weight:700;font-size:15px;cursor:pointer;transition:all .2s; }
  .cp-success-again:hover { background:#c73652;transform:translateY(-1px); }

  /* RESPONSIVE */
  @media (max-width:960px) {
    .cp-hero-grid,.cp-form-grid { grid-template-columns:1fr; }
    .cp-proc-grid { grid-template-columns:repeat(2,1fr); }
    .cp-ben-grid { grid-template-columns:repeat(2,1fr); }
    .cp-float { display:none; }
    .cp-form-card { padding:28px 22px; }
    .cp-row { grid-template-columns:1fr; }
    .cp-proc-connector { display:none; }
  }
  @media (max-width:560px) {
    .cp-ben-grid,.cp-proc-grid { grid-template-columns:1fr; }
    .cp-hero { padding:100px 0 60px; }
  }
  @media (prefers-reduced-motion:reduce) {
    *,*::before,*::after { animation-duration:.01ms !important;transition-duration:.01ms !important; }
    .cpRev,.cpRevL,.cpRevR { opacity:1 !important;transform:none !important; }
  }
`;

const PROC_ICONS = ["📝","📞","🎯","🚀"];

export default function CounsellingPage() {
  const [form, setForm] = useState({ name:"",mobile:"",email:"",qualification:"",course:"",goal:"",message:"" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const upd = (f, v) => { setForm(p => ({...p,[f]:v})); setErrors(p => ({...p,[f]:""})); };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Full name is required";
    if (!form.mobile.trim()) e.mobile = "Mobile is required";
    else if (!/^\d{10}$/.test(form.mobile)) e.mobile = "Enter valid 10-digit number";
    if (form.email && !/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email";
    if (!form.course) e.course = "Please select a course";
    if (!form.goal)   e.goal   = "Please select your goal";
    return e;
  };

  const submit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setSent(true);
  };

  const scrollToForm = () => document.getElementById("cp-form")?.scrollIntoView({ behavior:"smooth" });

  return (
    <>
      <style>{CSS}</style>
      <div className="cp">

        

        {/* HERO */}
        {/* <section className="cp-hero">
          <div className="cp-hero-glow1" /><div className="cp-hero-glow2" />
          <div className="cp-wrap">
            <div className="cp-hero-grid">
              <div>
                <div className="cp-badge"><span className="cp-badge-dot" /> Free · No Commitment · 30 Minutes</div>
                <h1>Free Career &<br /><em>Course Counselling</em></h1>
                <p className="cp-hero-sub">
                  Not sure which course is right for you? Talk to our expert counsellors and get a personalised plan based on your goals, level, and schedule.
                </p>
                <div className="cp-hero-btns">
                  <button className="cp-btn-red" onClick={scrollToForm}>Book My Free Session →</button>
                  <button className="cp-btn-ghost">▶ How It Works</button>
                </div>
              </div>
              <div className="cp-hero-right">
                <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=700&q=80" alt="Counselling session" className="cp-hero-img" />
                <div className="cp-hero-frame" />
                <div className="cp-float f1">
                  <div className="cp-float-ico">🎯</div>
                  <div><strong>Personalised Plan</strong><span>Built just for you</span></div>
                </div>
                <div className="cp-float f2">
                  <span style={{fontSize:22}}>✅</span>
                  <div><strong>100% Free</strong><span>Zero hidden charges</span></div>
                </div>
              </div>
            </div>
          </div>
        </section> */}

        {/* PROCESS */}
        <section className="cp-process">
          <div className="cp-wrap">
            <Reveal>
              <div className="cp-sh">
                <div className="cp-pill">How It Works</div>
                <h2>4 Simple Steps to Clarity</h2>
                <p>From form to personal guidance — the whole process takes less than 24 hours.</p>
              </div>
            </Reveal>
            <div className="cp-proc-grid">
              {process.map((p, i) => (
                <Reveal key={p.num} delay={i * 0.12}>
                  <div className="cp-proc-card">
                    <div className="cp-proc-num">{p.num}</div>
                    <div className="cp-proc-ico">{PROC_ICONS[i]}</div>
                    <h4>{p.title}</h4>
                    <p>{p.desc}</p>
                    {i < process.length - 1 && <div className="cp-proc-connector" />}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* BENEFITS */}
        <section className="cp-benefits">
          <div className="cp-wrap">
            <Reveal>
              <div className="cp-sh">
                <div className="cp-pill red">Why Book Counselling</div>
                <h2>Everything You Gain — For Free</h2>
                <p>Our counselling session is designed to save you time, money, and confusion.</p>
              </div>
            </Reveal>
            <div className="cp-ben-grid">
              {benefits.map((b, i) => (
                <Reveal key={b.title} delay={(i % 3) * 0.12}>
                  <div className="cp-ben-card">
                    <span className="cp-ben-icon">{b.icon}</span>
                    <h4>{b.title}</h4>
                    <p>{b.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* FORM */}
        <section className="cp-form-sec" id="cp-form">
          <div className="cp-wrap">
            <Reveal>
              <div className="cp-sh">
                <div className="cp-pill">Book Now</div>
                <h2>Reserve Your Free Session</h2>
                <p>Fill in your details and a counsellor will reach out within 24 hours.</p>
              </div>
            </Reveal>
            <div className="cp-form-grid">

              {/* FORM CARD */}
              <Reveal dir="left">
                <div className="cp-form-card">
                  {sent ? (
                    <div className="cp-success">
                      <div className="cp-success-icon">🎉</div>
                      <h3>Counselling Booked!</h3>
                      <p>Thank you, <strong>{form.name}</strong>!</p>
                      <p>Our counsellor will call you on <strong>{form.mobile}</strong> within 24 hours.</p>
                      {form.course && <p style={{marginTop:8,fontSize:14,color:"#94a3b8"}}>Interested in: <strong>{form.course}</strong></p>}
                      {form.goal && <p style={{fontSize:14,color:"#94a3b8"}}>Goal: <strong>{form.goal}</strong></p>}
                      <button className="cp-success-again" onClick={() => { setForm({name:"",mobile:"",email:"",qualification:"",course:"",goal:"",message:""}); setSent(false); }}>
                        Book Another
                      </button>
                    </div>
                  ) : (
                    <>
                      <h2>Counselling Request</h2>
                      <p>Share your details so we can prepare the most helpful session for you.</p>

                      <div className="cp-row">
                        <div className="cp-field">
                          <label className="cp-label">Full Name *</label>
                          <input className={`cp-input${errors.name?" err":""}`} placeholder="Your full name" value={form.name} onChange={e => upd("name",e.target.value)} />
                          {errors.name && <p className="cp-err">{errors.name}</p>}
                        </div>
                        <div className="cp-field">
                          <label className="cp-label">Mobile *</label>
                          <input className={`cp-input${errors.mobile?" err":""}`} placeholder="10-digit number" maxLength={10} value={form.mobile} onChange={e => upd("mobile",e.target.value)} />
                          {errors.mobile && <p className="cp-err">{errors.mobile}</p>}
                        </div>
                      </div>

                      <div className="cp-row">
                        <div className="cp-field">
                          <label className="cp-label">Email (optional)</label>
                          <input className={`cp-input${errors.email?" err":""}`} placeholder="you@example.com" value={form.email} onChange={e => upd("email",e.target.value)} />
                          {errors.email && <p className="cp-err">{errors.email}</p>}
                        </div>
                        <div className="cp-field">
                          <label className="cp-label">Qualification (optional)</label>
                          <input className="cp-input" placeholder="e.g. 12th Pass, Graduate" value={form.qualification} onChange={e => upd("qualification",e.target.value)} />
                        </div>
                      </div>

                      <div className="cp-row">
                        <div className="cp-field">
                          <label className="cp-label">Interested Course *</label>
                          <select className={`cp-input${errors.course?" err":""}`} value={form.course} onChange={e => upd("course",e.target.value)}>
                            <option value="">Select course</option>
                            {courses.map(c => <option key={c}>{c}</option>)}
                          </select>
                          {errors.course && <p className="cp-err">{errors.course}</p>}
                        </div>
                        <div className="cp-field">
                          <label className="cp-label">Career Goal *</label>
                          <select className={`cp-input${errors.goal?" err":""}`} value={form.goal} onChange={e => upd("goal",e.target.value)}>
                            <option value="">Select goal</option>
                            {goals.map(g => <option key={g}>{g}</option>)}
                          </select>
                          {errors.goal && <p className="cp-err">{errors.goal}</p>}
                        </div>
                      </div>

                      <div className="cp-field">
                        <label className="cp-label">Your Query (optional)</label>
                        <textarea className="cp-input" rows={3} placeholder="Any specific questions or doubts you want to discuss..." value={form.message} onChange={e => upd("message",e.target.value)} style={{resize:"vertical"}} />
                      </div>

                      <button className="cp-submit" onClick={submit}>📞 Book My Free Counselling Session</button>
                    </>
                  )}
                </div>
              </Reveal>

              {/* SIDEBAR */}
              <Reveal dir="right" delay={0.1}>
                <div className="cp-sidebar">
                  <div className="cp-info-card">
                    <h3>What to Expect</h3>
                    <div className="cp-info-list">
                      {[
                        "A friendly 30-minute one-on-one call with an expert counsellor.",
                        "Honest assessment of your current English level.",
                        "Clear course recommendation matched to your goals.",
                        "Fee structure, batch schedule, and scholarship details.",
                        "Answers to every question — no sales pressure whatsoever.",
                      ].map((t,i) => (
                        <div key={i} className="cp-info-item">
                          <div className="cp-info-dot" style={{animationDelay:i*.3+"s"}} />
                          <p>{t}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="cp-contact-card">
                    <h4>Need Immediate Help?</h4>
                    {[
                      { icon:"📞", bg:"#eff6ff", label:"Call Us", val:"+91 9999999999" },
                      { icon:"✉️", bg:"#f0fdf4", label:"Email",   val:"info@englishraj.com" },
                      { icon:"📍", bg:"#fff1f2", label:"Location", val:"Sangli, Maharashtra" },
                      { icon:"🕐", bg:"#fef3c7", label:"Hours",   val:"Mon–Sat: 9AM–7PM" },
                    ].map((c,i) => (
                      <div key={i} className="cp-crow">
                        <div className="cp-cico" style={{background:c.bg}}>{c.icon}</div>
                        <div><small>{c.label}</small><p>{c.val}</p></div>
                      </div>
                    ))}
                    <button className="cp-wa-btn">💬 Chat on WhatsApp</button>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="cp-cta">
          <Reveal>
            <h2>Stop Guessing. Start Growing.</h2>
            <p>One free 30-minute session could be the turning point in your career. Book it today.</p>
            
          </Reveal>
        </section>

        

        <a href="https://wa.me/919999999999" target="_blank" rel="noreferrer" className="cp-wa-float" aria-label="WhatsApp">💬</a>

      </div>
    </>
  );
}