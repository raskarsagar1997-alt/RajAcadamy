import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaHome,
  FaInfoCircle,
  FaBookOpen,
  FaChalkboardTeacher,
  FaImages,
  FaPhoneAlt,
} from "react-icons/fa";

const navLinks = [
  { label: "Home", to: "/", icon: <FaHome /> },
  { label: "About", to: "/about", icon: <FaInfoCircle /> },
  {
    label: "Courses",
    to: "/courses",
    icon: <FaBookOpen />,
    badge: "New",
  },
  {
    label: "Teachers",
    to: "/teachers",
    icon: <FaChalkboardTeacher />,
  },
  { label: "Gallery", to: "/gallery", icon: <FaImages /> },
  { label: "Contact", to: "/contact", icon: <FaPhoneAlt /> },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const location = useLocation();

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);

      if (window.innerWidth > 768) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <nav style={styles.nav}>
      <div style={styles.inner}>
        {/* Brand */}
        <Link to="/" style={styles.brand}>
          <div style={styles.brandIcon}>E</div>

          <span style={styles.brandText}>
            <span style={styles.brandAccent}>English</span> Raj Academy
          </span>
        </Link>

        {/* Desktop Menu */}
        {!isMobile && (
          <ul style={styles.navLinks}>
            {navLinks.map((link) => {
              const isActive = location.pathname === link.to;

              return (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    style={{
                      ...styles.navLink,
                      ...(isActive ? styles.navLinkActive : {}),
                    }}
                  >
                    {link.icon}
                    <span>{link.label}</span>

                    {link.badge && (
                      <span style={styles.badge}>{link.badge}</span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        )}

        {/* Admission Button */}
        {!isMobile && (
          <Link to="/admission" style={styles.btnAdmission}>
            ✏ Admission Now
          </Link>
        )}

        {/* Mobile Hamburger */}
        {isMobile && (
          <button
            style={styles.hamburger}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        )}
      </div>

      {/* Mobile Menu */}
      {isMobile && menuOpen && (
        <div style={styles.mobileMenu}>
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              style={styles.mobileLink}
              onClick={() => setMenuOpen(false)}
            >
              {link.icon}
              <span>{link.label}</span>
            </Link>
          ))}

          <Link
            to="/admission"
            style={styles.mobileBtnAdmission}
            onClick={() => setMenuOpen(false)}
          >
            ✏ Admission Now
          </Link>
        </div>
      )}
    </nav>
  );
}

const styles = {
  nav: {
    background:
      "linear-gradient(135deg, #ff6b6b 0%, #ee0979 50%, #7c3aed 100%)",
    boxShadow: "0 8px 25px rgba(124,58,237,0.25)",
    position: "sticky",
    top: 0,
    zIndex: 100,
    fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
  },

  inner: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 1.5rem",
    height: "70px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },

  brand: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    textDecoration: "none",
  },

  brandIcon: {
    width: "40px",
    height: "40px",
    borderRadius: "10px",
    background: "rgba(255,255,255,0.2)",
    backdropFilter: "blur(10px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    fontWeight: "700",
    fontSize: "18px",
    border: "1px solid rgba(255,255,255,0.2)",
  },

  brandText: {
    color: "#fff",
    fontSize: "18px",
    fontWeight: "700",
  },

  brandAccent: {
    color: "#ffe082",
  },

  navLinks: {
    display: "flex",
    alignItems: "center",
    listStyle: "none",
    gap: "8px",
    margin: 0,
    padding: 0,
  },

  navLink: {
    textDecoration: "none",
    color: "#fff",
    fontSize: "14px",
    fontWeight: "500",
    padding: "8px 14px",
    borderRadius: "8px",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    transition: "all 0.3s ease",
  },

  navLinkActive: {
    background: "rgba(255,255,255,0.2)",
    backdropFilter: "blur(10px)",
  },

  badge: {
    background: "#ffb703",
    color: "#111827",
    fontSize: "10px",
    fontWeight: "700",
    padding: "2px 6px",
    borderRadius: "20px",
  },

  btnAdmission: {
    background: "#fff",
    color: "#7c3aed",
    textDecoration: "none",
    padding: "10px 18px",
    borderRadius: "10px",
    fontWeight: "700",
    fontSize: "14px",
    display: "flex",
    alignItems: "center",
    gap: "6px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.12)",
  },

  hamburger: {
    background: "rgba(255,255,255,0.15)",
    border: "none",
    color: "#fff",
    fontSize: "22px",
    padding: "8px 12px",
    borderRadius: "8px",
    cursor: "pointer",
  },

  mobileMenu: {
    display: "flex",
    flexDirection: "column",
    background: "rgba(124,58,237,0.95)",
    backdropFilter: "blur(15px)",
    padding: "1rem 1.5rem",
    gap: "8px",
  },

  mobileLink: {
    textDecoration: "none",
    color: "#fff",
    fontSize: "15px",
    fontWeight: "500",
    padding: "12px",
    borderRadius: "8px",
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },

  mobileBtnAdmission: {
    marginTop: "10px",
    background: "#fff",
    color: "#7c3aed",
    textDecoration: "none",
    textAlign: "center",
    padding: "12px 16px",
    borderRadius: "10px",
    fontWeight: "700",
  },
};