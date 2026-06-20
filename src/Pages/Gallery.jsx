const galleryItems = [
  { image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800", title: "English Speaking Class" },
  { image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800", title: "Group Discussion Session" },
  { image: "https://images.unsplash.com/photo-1513258496099-48168024aec0?w=800", title: "Student Interaction" },
  { image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=800", title: "Expert Trainer Session" },
  { image: "https://images.unsplash.com/photo-1588072432836-e10032774350?w=800", title: "Classroom Learning" },
  { image: "https://images.unsplash.com/photo-1529390079861-591de354faf5?w=800", title: "Personality Development" },
];

export default function Gallery() {
  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", color: "#1a1a2e" }}>

      {/* ── HERO HEADER ── */}
      {/* <section style={{
        background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 60%, #0f3460 100%)",
        color: "#fff", padding: "72px 24px", textAlign: "center",
        position: "relative", overflow: "hidden",
      }}> */}

      <section
  style={{
    background: `
      linear-gradient(
        rgba(26,26,46,0.85),
        rgba(15,52,96,0.85)
      ),
      url("https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1600&q=80")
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
          }}>Our Gallery</span>
          <h1 style={{ fontSize: "clamp(1.8rem, 5vw, 3rem)", fontWeight: 800, margin: "0 0 14px" }}>
            Academy <span style={{ color: "#e94560" }}>Moments</span>
          </h1>
          <p style={{ fontSize: 17, opacity: 0.8, maxWidth: 520, margin: "0 auto" }}>
            Explore our classroom activities, English speaking sessions, group discussions,
            personality development workshops and student success stories.
          </p>
        </div>
        <div style={{ position: "absolute", top: -60, right: -60, width: 280, height: 280, borderRadius: "50%", border: "1px solid rgba(233,69,96,0.15)" }} />
        <div style={{ position: "absolute", bottom: -70, left: -40, width: 220, height: 220, borderRadius: "50%", border: "1px solid rgba(255,255,255,0.08)" }} />
      </section>

      {/* ── GALLERY GRID ── */}
<section
  style={{
    background: `
      linear-gradient(
        rgba(248,250,252,0.95),
        rgba(248,250,252,0.95)
      ),
      url("https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1600&q=80")
    `,
    backgroundSize: "cover",
    backgroundPosition: "center",
    padding: "72px 24px",
  }}
>        
  <div
    style={{
      width: "100%",
      margin: "0 auto",
    }}
  >
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
        gap: 24,
      }}
    >
      {galleryItems.map((item, index) => (
        <div
          key={index}
          style={{
            position: "relative",
            overflow: "hidden",
            borderRadius: 16,
            boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
            cursor: "pointer",
          }}
        >
          <img
            src={item.image}
            alt={item.title}
            style={{
              width: "100%",
              height: 280,
              objectFit: "cover",
              transition: "all 0.4s ease",
              display: "block",
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.transform = "scale(1.08)")
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.transform = "scale(1)")
            }
          />
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              width: "100%",
              padding: "20px",
              background:
                "linear-gradient(transparent, rgba(0,0,0,0.85))",
              color: "#fff",
            }}
          >
            <h5 style={{ margin: 0, fontWeight: 700 }}>{item.title}</h5>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

      {/* ── FOOTER WITH FULL-WIDTH MAP ── */}
      <footer style={{ background: "#1a1a2e", color: "#94a3b8" }}>

       

        

        {/* Footer Links */}
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "52px 32px 28px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 40, marginBottom: 40 }}>

            {/* Brand */}
           

           

            

          </div>

          {/* CTA Text */}
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <h3 style={{ color: "#fff", fontWeight: 700, marginBottom: 10, fontSize: "1.3rem" }}>
              🎓 Learn • Practice • Succeed
            </h3>
            <p style={{ color: "#475569", maxWidth: 600, margin: "0 auto", fontSize: 14, lineHeight: 1.75 }}>
              Join English Raj Academy and become part of a learning community that focuses on
              confidence, communication and career success.
            </p>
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