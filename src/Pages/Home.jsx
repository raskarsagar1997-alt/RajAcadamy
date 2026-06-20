import { useState } from "react";
import {
  FaUserGraduate,
  FaBook,
  FaChalkboardTeacher,
  FaWhatsapp,
  FaStar,
  FaArrowRight,
  FaPlayCircle,
} from "react-icons/fa";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');

  .era-page * { box-sizing: border-box; margin: 0; padding: 0; }
  .era-page {
    font-family: 'DM Sans', sans-serif;
    color: #1e293b;
    background: #fff;
  }

  /* ── HERO ── */
  .era-hero {
  background:
    linear-gradient(
      rgba(15, 23, 42, 0.78),
      rgba(15, 23, 42, 0.78)
    ),
    url("https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1600&q=80");

  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  background-attachment: fixed;

  padding: 90px 0 80px;
  overflow: hidden;
  position: relative;
}
  .era-hero::before {
    content: '';
    position: absolute;
    top: -80px; right: -80px;
    width: 420px; height: 420px;
    border-radius: 50%;
    background: rgba(245,158,11,0.08);
  }
  .era-hero::after {
    content: '';
    position: absolute;
    bottom: -60px; left: -60px;
    width: 300px; height: 300px;
    border-radius: 50%;
    background: rgba(99,102,241,0.06);
  }
  .era-container { max-width: 1200px; margin: 0 auto; padding: 0 24px; }
  .era-hero-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 60px;
    align-items: center;
  }
  .era-hero-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: rgba(245,158,11,0.15);
    border: 1px solid rgba(245,158,11,0.3);
    color: #fbbf24;
    font-size: 13px;
    font-weight: 500;
    padding: 6px 14px;
    border-radius: 50px;
    margin-bottom: 24px;
  }
  .era-hero-badge span {
    width: 6px; height: 6px;
    border-radius: 50%;
    background: #f59e0b;
    display: inline-block;
  }
  .era-hero h1 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(36px, 5vw, 58px);
    font-weight: 800;
    color: #fff;
    line-height: 1.15;
    margin-bottom: 20px;
  }
  .era-hero h1 em {
    font-style: normal;
    color: #f59e0b;
  }
  .era-hero p {
    font-size: 17px;
    color: #94a3b8;
    line-height: 1.7;
    margin-bottom: 36px;
    max-width: 480px;
  }
  .era-btn-primary {
    background: #f59e0b;
    color: #0f172a;
    font-weight: 600;
    font-size: 15px;
    padding: 13px 28px;
    border-radius: 10px;
    border: none;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    text-decoration: none;
    transition: background 0.2s, transform 0.15s;
  }
  .era-btn-primary:hover { background: #fbbf24; transform: translateY(-2px); }
  .era-btn-outline {
    background: transparent;
    color: #fff;
    font-weight: 500;
    font-size: 15px;
    padding: 13px 28px;
    border-radius: 10px;
    border: 1.5px solid rgba(255,255,255,0.25);
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    text-decoration: none;
    transition: border-color 0.2s, background 0.2s;
  }
  .era-btn-outline:hover { border-color: rgba(255,255,255,0.5); background: rgba(255,255,255,0.06); }
  .era-hero-btns { display: flex; gap: 14px; flex-wrap: wrap; }
  .era-hero-img {
    width: 100%;
    border-radius: 20px;
    object-fit: cover;
    height: 400px;
    display: block;
    position: relative;
    z-index: 1;
  }
  .era-hero-img-wrap {
    position: relative;
  }
  .era-hero-img-wrap::before {
    content: '';
    position: absolute;
    inset: -10px;
    border-radius: 24px;
    border: 2px solid rgba(245,158,11,0.2);
    z-index: 0;
  }
  .era-hero-float {
    position: absolute;
    bottom: 24px;
    left: -20px;
    background: #fff;
    border-radius: 12px;
    padding: 12px 18px;
    box-shadow: 0 8px 30px rgba(0,0,0,0.15);
    display: flex;
    align-items: center;
    gap: 10px;
    z-index: 2;
  }
  .era-hero-float-icon {
    width: 40px; height: 40px;
    background: #fef3c7;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
  }
  .era-hero-float p { font-size: 12px; color: #64748b; margin: 0; }
  .era-hero-float strong { font-size: 15px; color: #0f172a; display: block; }

  /* ── STATS ── */
  .era-stats {
    background: #f8fafc;
    padding: 60px 0;
    border-bottom: 1px solid #e2e8f0;
  }
  .era-stats-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 24px;
  }
  .era-stat-card {
    background: #fff;
    border: 1px solid #e2e8f0;
    border-radius: 16px;
    padding: 28px 24px;
    text-align: center;
    transition: box-shadow 0.2s, transform 0.2s;
  }
  .era-stat-card:hover { box-shadow: 0 8px 30px rgba(0,0,0,0.08); transform: translateY(-4px); }
  .era-stat-num {
    font-family: 'Playfair Display', serif;
    font-size: 40px;
    font-weight: 700;
    color: #0f172a;
  }
  .era-stat-num span { color: #f59e0b; }
  .era-stat-label { font-size: 14px; color: #64748b; margin-top: 4px; font-weight: 500; }

  /* ── SECTION TITLES ── */
  .era-section { padding: 80px 0; }
  .era-section-alt { background: #f8fafc; }
  .era-section-title {
    text-align: center;
    margin-bottom: 56px;
  }
  .era-section-title .pill {
    display: inline-block;
    background: #fef3c7;
    color: #b45309;
    font-size: 12px;
    font-weight: 600;
    padding: 4px 14px;
    border-radius: 50px;
    margin-bottom: 12px;
    text-transform: uppercase;
    letter-spacing: 0.08em;
  }
  .era-section-title h2 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(26px, 4vw, 38px);
    font-weight: 700;
    color: #0f172a;
    line-height: 1.25;
  }
  .era-section-title p {
    font-size: 16px;
    color: #64748b;
    margin-top: 12px;
    max-width: 520px;
    margin-left: auto;
    margin-right: auto;
    line-height: 1.7;
  }

  /* ── WHY US ── */
  .era-why-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 28px;
  }
  .era-why-card {
    background: #fff;
    border: 1px solid #e2e8f0;
    border-radius: 20px;
    padding: 36px 28px;
    text-align: center;
    transition: box-shadow 0.2s, transform 0.2s, border-color 0.2s;
  }
  .era-why-card:hover {
    box-shadow: 0 12px 40px rgba(0,0,0,0.09);
    transform: translateY(-6px);
    border-color: #f59e0b;
  }
  .era-why-icon {
    width: 72px; height: 72px;
    border-radius: 18px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 20px;
    font-size: 30px;
  }
  .era-why-icon.blue { background: #eff6ff; color: #3b82f6; }
  .era-why-icon.green { background: #f0fdf4; color: #22c55e; }
  .era-why-icon.red { background: #fff1f2; color: #ef4444; }
  .era-why-card h4 {
    font-size: 18px;
    font-weight: 600;
    color: #0f172a;
    margin-bottom: 10px;
  }
  .era-why-card p { font-size: 14.5px; color: #64748b; line-height: 1.7; }

  /* ── COURSES ── */
  .era-courses-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 28px;
  }
  .era-course-card {
    background: #fff;
    border: 1px solid #e2e8f0;
    border-radius: 20px;
    overflow: hidden;
    transition: box-shadow 0.2s, transform 0.2s;
  }
  .era-course-card:hover { box-shadow: 0 12px 40px rgba(0,0,0,0.1); transform: translateY(-4px); }
  .era-course-top {
    padding: 28px 28px 20px;
    border-bottom: 1px solid #f1f5f9;
  }
  .era-course-tag {
    display: inline-block;
    font-size: 11px;
    font-weight: 600;
    padding: 3px 10px;
    border-radius: 50px;
    margin-bottom: 14px;
    text-transform: uppercase;
    letter-spacing: 0.07em;
  }
  .era-course-tag.amber { background: #fef3c7; color: #b45309; }
  .era-course-tag.blue { background: #eff6ff; color: #1d4ed8; }
  .era-course-tag.purple { background: #f5f3ff; color: #7c3aed; }
  .era-course-card h4 { font-size: 19px; font-weight: 600; color: #0f172a; margin-bottom: 10px; }
  .era-course-card p { font-size: 14px; color: #64748b; line-height: 1.65; }
  .era-course-bottom {
    padding: 18px 28px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .era-course-meta { font-size: 13px; color: #94a3b8; }
  .era-course-btn {
    background: #0f172a;
    color: #fff;
    font-size: 13px;
    font-weight: 500;
    padding: 8px 16px;
    border-radius: 8px;
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 6px;
    transition: background 0.2s;
  }
  .era-course-btn:hover { background: #1e293b; }

  /* ── TESTIMONIALS ── */
  .era-test-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 28px;
  }
  .era-test-card {
    background: #fff;
    border: 1px solid #e2e8f0;
    border-radius: 20px;
    padding: 28px;
    transition: box-shadow 0.2s;
  }
  .era-test-card:hover { box-shadow: 0 8px 30px rgba(0,0,0,0.08); }
  .era-stars { color: #f59e0b; font-size: 14px; margin-bottom: 14px; display: flex; gap: 3px; }
  .era-test-card p { font-size: 15px; color: #334155; line-height: 1.75; margin-bottom: 20px; font-style: italic; }
  .era-test-author { display: flex; align-items: center; gap: 12px; }
  .era-avatar {
    width: 42px; height: 42px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    font-size: 15px;
    flex-shrink: 0;
  }
  .era-avatar.a1 { background: #eff6ff; color: #3b82f6; }
  .era-avatar.a2 { background: #f0fdf4; color: #22c55e; }
  .era-avatar.a3 { background: #fef3c7; color: #b45309; }
  .era-author-name { font-weight: 600; font-size: 14px; color: #0f172a; }
  .era-author-sub { font-size: 12px; color: #94a3b8; margin-top: 2px; }

  /* ── ENQUIRY ── */
  .era-form-wrap {
    max-width: 620px;
    margin: 0 auto;
    background: #fff;
    border: 1px solid #e2e8f0;
    border-radius: 24px;
    padding: 44px 40px;
    box-shadow: 0 8px 40px rgba(0,0,0,0.07);
  }
  .era-form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  .era-input {
    width: 100%;
    padding: 12px 16px;
    font-size: 14.5px;
    font-family: 'DM Sans', sans-serif;
    border: 1.5px solid #e2e8f0;
    border-radius: 10px;
    outline: none;
    color: #1e293b;
    background: #f8fafc;
    margin-bottom: 16px;
    transition: border-color 0.2s;
  }
  .era-input:focus { border-color: #f59e0b; background: #fff; }
  .era-input::placeholder { color: #94a3b8; }
  .era-submit {
    width: 100%;
    background: #0f172a;
    color: #fff;
    font-size: 15px;
    font-weight: 600;
    padding: 14px;
    border-radius: 10px;
    border: none;
    cursor: pointer;
    font-family: 'DM Sans', sans-serif;
    transition: background 0.2s;
    margin-top: 4px;
  }
  .era-submit:hover { background: #1e293b; }

  /* ── FOOTER ── */
  .era-footer {
    background: #0f172a;
    color: #94a3b8;
    padding: 56px 0 32px;
  }
  .era-footer-grid {
    display: grid;
    grid-template-columns: 2fr 1fr 1fr;
    gap: 48px;
    margin-bottom: 40px;
  }
  .era-footer-brand {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 16px;
  }
  .era-footer-brand-icon {
    width: 36px; height: 36px;
    background: #f59e0b;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'Playfair Display', serif;
    font-weight: 700;
    font-size: 18px;
    color: #0f172a;
  }
  .era-footer-brand-name {
    font-family: 'Playfair Display', serif;
    font-size: 17px;
    font-weight: 700;
    color: #fff;
  }
  .era-footer-desc { font-size: 14px; line-height: 1.75; color: #64748b; }
  .era-footer h6 { color: #fff; font-size: 14px; font-weight: 600; margin-bottom: 16px; letter-spacing: 0.04em; }
  .era-footer ul { list-style: none; display: flex; flex-direction: column; gap: 10px; }
  .era-footer ul li a { color: #64748b; font-size: 14px; text-decoration: none; transition: color 0.2s; }
  .era-footer ul li a:hover { color: #f59e0b; }
  .era-footer-bottom {
    border-top: 1px solid rgba(255,255,255,0.07);
    padding-top: 28px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .era-footer-bottom p { font-size: 13px; color: #475569; }

  /* ── WHATSAPP ── */
  .era-wa {
    position: fixed;
    right: 24px;
    bottom: 24px;
    width: 58px; height: 58px;
    background: #25d366;
    color: #fff;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 26px;
    text-decoration: none;
    box-shadow: 0 6px 24px rgba(37,211,102,0.4);
    z-index: 999;
    transition: transform 0.2s, box-shadow 0.2s;
  }
  .era-wa:hover { transform: scale(1.1); box-shadow: 0 8px 32px rgba(37,211,102,0.5); }

  /* ── RESPONSIVE ── */
  @media (max-width: 900px) {
    .era-hero-grid, .era-why-grid, .era-courses-grid, .era-test-grid { grid-template-columns: 1fr; }
    .era-stats-grid { grid-template-columns: repeat(2, 1fr); }
    .era-footer-grid { grid-template-columns: 1fr; gap: 32px; }
    .era-form-row { grid-template-columns: 1fr; }
    .era-hero-float { display: none; }
    .era-form-wrap { padding: 28px 20px; }
    .era-footer-bottom { flex-direction: column; gap: 8px; text-align: center; }
  }
  @media (max-width: 500px) {
    .era-stats-grid { grid-template-columns: repeat(2, 1fr); }
    .era-hero { padding: 60px 0 50px; }
  }
`;

const courses = [
  {
    tag: "amber", tagLabel: "Beginner",
    title: "Spoken English",
    desc: "Build fluency and confidence in everyday communication through practical speaking sessions.",
    duration: "3 Months",
  },
  {
    tag: "blue", tagLabel: "Intermediate",
    title: "Grammar Mastery",
    desc: "Master English grammar from basics to advanced with structured lessons and exercises.",
    duration: "2 Months",
  },
  {
    tag: "purple", tagLabel: "Advanced",
    title: "Interview Preparation",
    desc: "Crack interviews with powerful communication, body language, and HR question practice.",
    duration: "1 Month",
  },
];

const testimonials = [
  { name: "Rahul Patil", role: "Software Engineer", initials: "RP", av: "a1", text: "My English communication improved significantly. The trainers are very supportive and the sessions are very practical." },
  { name: "Priya Sharma", role: "MBA Student", initials: "PS", av: "a2", text: "Excellent trainers and interactive sessions. I got selected in campus placement after joining this academy!" },
  { name: "Akash More", role: "Sales Executive", initials: "AM", av: "a3", text: "Best spoken English institute in the city. Highly recommend to anyone who wants to grow professionally." },
];

export default function Home() {
  const [form, setForm] = useState({ name: "", mobile: "", course: "", message: "" });

  return (
    <>
      <style>{styles}</style>
      <div className="era-page">

        {/* ── HERO ── */}
        <section className="era-hero">
          <div className="era-container">
            <div className="era-hero-grid">
              <div>
                <div className="era-hero-badge">
                  <span></span> #1 English Academy in Sangli
                </div>
                <h1>Learn English With <em>Confidence</em></h1>
                <p>Join the best Spoken English & Personality Development Academy. Transform your communication skills and unlock your career potential.</p>
                <div className="era-hero-btns">
                  <a href="#enquiry" className="era-btn-primary">
                    Apply Now <FaArrowRight size={13} />
                  </a>
                  <a href="#courses" className="era-btn-outline">
                    <FaPlayCircle size={16} /> View Courses
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── STATS ── */}
        <section className="era-stats">
          <div className="era-container">
            <div className="era-stats-grid">
              {[
                { num: "500", suffix: "+", label: "Students Enrolled" },
                { num: "15", suffix: "+", label: "Courses Available" },
                { num: "10", suffix: "+", label: "Expert Teachers" },
                { num: "100", suffix: "%", label: "Student Support" },
              ].map((s) => (
                <div className="era-stat-card" key={s.label}>
                  <div className="era-stat-num">{s.num}<span>{s.suffix}</span></div>
                  <div className="era-stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── WHY US ── */}
        <section className="era-section">
          <div className="era-container">
            <div className="era-section-title">
              <div className="pill">Why Choose Us</div>
              <h2>The English Raj Difference</h2>
              <p>We combine expert training with practical learning to help you achieve real results.</p>
            </div>
            <div className="era-why-grid">
              <div className="era-why-card">
                <div className="era-why-icon blue"><FaUserGraduate /></div>
                <h4>Expert Training</h4>
                <p>Experienced trainers specialising in spoken English, personality development and communication skills.</p>
              </div>
              <div className="era-why-card">
                <div className="era-why-icon green"><FaBook /></div>
                <h4>Practical Learning</h4>
                <p>Daily speaking practice, group activities, and real-world scenario exercises to build fluency fast.</p>
              </div>
              <div className="era-why-card">
                <div className="era-why-icon red"><FaChalkboardTeacher /></div>
                <h4>Career Growth</h4>
                <p>Sharpen interview skills, workplace communication, and public speaking for career advancement.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ── COURSES ── */}
        <section className="era-section era-section-alt" id="courses">
          <div className="era-container">
            <div className="era-section-title">
              <div className="pill">Our Courses</div>
              <h2>Popular Courses</h2>
              <p>Choose a course designed to help you speak English naturally and confidently.</p>
            </div>
            <div className="era-courses-grid">
              {courses.map((c) => (
                <div className="era-course-card" key={c.title}>
                  <div className="era-course-top">
                    <div className={`era-course-tag ${c.tag}`}>{c.tagLabel}</div>
                    <h4>{c.title}</h4>
                    <p>{c.desc}</p>
                  </div>
                  <div className="era-course-bottom">
                    <span className="era-course-meta">⏱ {c.duration}</span>
                    <button className="era-course-btn">
                      Read More <FaArrowRight size={11} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── TESTIMONIALS ── */}
        <section className="era-section">
          <div className="era-container">
            <div className="era-section-title">
              <div className="pill">Testimonials</div>
              <h2>What Students Say</h2>
              <p>Real stories from students who transformed their English and careers.</p>
            </div>
            <div className="era-test-grid">
              {testimonials.map((t) => (
                <div className="era-test-card" key={t.name}>
                  <div className="era-stars">
                    {[...Array(5)].map((_, i) => <FaStar key={i} />)}
                  </div>
                  <p>"{t.text}"</p>
                  <div className="era-test-author">
                    <div className={`era-avatar ${t.av}`}>{t.initials}</div>
                    <div>
                      <div className="era-author-name">{t.name}</div>
                      <div className="era-author-sub">{t.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── ENQUIRY ── */}
        <section className="era-section era-section-alt" id="enquiry">
          <div className="era-container">
            <div className="era-section-title">
              <div className="pill">Free Enquiry</div>
              <h2>Get In Touch</h2>
              <p>Fill the form below and our team will contact you within 24 hours.</p>
            </div>
            <div className="era-form-wrap">
              <div className="era-form-row">
                <input className="era-input" placeholder="Full Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
                <input className="era-input" placeholder="Mobile Number" value={form.mobile} onChange={e => setForm({...form, mobile: e.target.value})} />
              </div>
              <select className="era-input" value={form.course} onChange={e => setForm({...form, course: e.target.value})}>
                <option value="">Select Course</option>
                <option>Spoken English</option>
                <option>Grammar Mastery</option>
                <option>Interview Preparation</option>
              </select>
              <textarea className="era-input" rows={4} placeholder="Message (Optional)" value={form.message} onChange={e => setForm({...form, message: e.target.value})} style={{resize:"vertical"}} />
              <button className="era-submit">Submit Enquiry →</button>
            </div>
          </div>
        </section>

        {/* ── FOOTER ── */}
{/* ── FOOTER WITH FULL-WIDTH MAP ── */}
      <footer style={{ background: "#1a1a2e", color: "#94a3b8" }}>

        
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

 
        {/* ── WHATSAPP ── */}
        <a
          href="https://wa.me/919999999999"
          target="_blank"
          rel="noreferrer"
          className="era-wa"
          aria-label="Chat on WhatsApp"
        >
          <FaWhatsapp />
        </a>

      </div>
    </>
  );
}