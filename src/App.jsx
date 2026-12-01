
import { useState, useEffect } from "react";

import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion
} from "framer-motion";

import {
  FaGithub,
  FaLinkedinIn,
  FaEnvelope
} from "react-icons/fa6";

import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Credentials from "./components/Credentials";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

const bannerWords = [
  "Open to Remote Opportunities",
  "Full-Stack Development",
  "Software Engineering",
  "React & TypeScript",
  "Technical Problem-Solving",
  "Application Support",
  "Business Solutions",
  "Creative Development",
  "Available for Freelance Projects",
  "Let's Connect"
];

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/TashyraA",
    icon: FaGithub,
    external: true
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/tashyraadams/",
    icon: FaLinkedinIn,
    external: true
  },
  {
    label: "Email",
    href: "mailto:Tashyra.adams@yahoo.com",
    icon: FaEnvelope,
    external: false
  }
];

const App = () => {
  const [loaded, setLoaded] = useState(false);
  const [bannerPaused, setBannerPaused] = useState(false);

  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();

  const progressScale = useSpring(
    scrollYProgress,
    {
      stiffness: 120,
      damping: 30,
      mass: 0.2
    }
  );

  const horizonY = useTransform(
    scrollYProgress,
    [0, 0.32, 0.65, 1],
    [240, 120, 10, -40]
  );

  const horizonScale = useTransform(
    scrollYProgress,
    [0, 0.32, 0.65, 1],
    [0.7, 0.88, 1, 1.08]
  );

  const horizonOpacity = useTransform(
    scrollYProgress,
    [0, 0.12, 0.35, 0.75],
    [0.1, 0.25, 0.72, 1]
  );

  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const timer = window.setTimeout(
      () => setLoaded(true),
      prefersReducedMotion ? 0 : 900
    );

    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  return (
    <div className="app">

      {/* SCROLL PROGRESS */}

      {loaded && (
        <motion.div
          className="scroll-progress"
          aria-hidden="true"
          style={{
            scaleX: prefersReducedMotion
              ? scrollYProgress
              : progressScale
          }}
        />
      )}

      {/* LOADING SCREEN */}

      {!loaded && <Loader />}

      {loaded && (
        <>

          {/* ACCESSIBILITY */}

          <a
            className="skip-to-content"
            href="#main-content"
          >
            Skip to main content
          </a>

          {/* ANIMATED BACKGROUND */}

          <div
            className="page-backdrop"
            aria-hidden="true"
          >
            <motion.div
              className="page-horizon"
              style={
                prefersReducedMotion
                  ? {
                      y: 0,
                      scale: 1,
                      opacity: 0.72
                    }
                  : {
                      y: horizonY,
                      scale: horizonScale,
                      opacity: horizonOpacity
                    }
              }
            />

            <span className="page-orb page-orb-one" />

            <span className="page-orb page-orb-two" />

            <span className="page-grid" />
          </div>

          {/* NAVIGATION */}

          <Navbar />

          {/* SOCIAL MEDIA RAIL */}

          <aside
            className="social-rail"
            aria-label="Social and contact links"
          >
            {socialLinks.map((social, index) => {
              const Icon = social.icon;

              return (
                <motion.a
                  key={social.label}
                  className="social-rail-link"
                  href={social.href}
                  target={
                    social.external
                      ? "_blank"
                      : undefined
                  }
                  rel={
                    social.external
                      ? "noopener noreferrer"
                      : undefined
                  }
                  aria-label={
                    social.external
                      ? `${social.label} profile (opens in a new tab)`
                      : "Send me an email"
                  }
                  title={social.label}
                  initial={
                    prefersReducedMotion
                      ? false
                      : {
                          opacity: 0,
                          x: -10
                        }
                  }
                  animate={{
                    opacity: 1,
                    x: 0
                  }}
                  transition={{
                    duration: prefersReducedMotion
                      ? 0
                      : 0.5,
                    delay: prefersReducedMotion
                      ? 0
                      : 0.2 + index * 0.08
                  }}
                >
                  <Icon aria-hidden="true" />
                </motion.a>
              );
            })}
          </aside>

          {/* MAIN PORTFOLIO CONTENT */}

          <main
            id="main-content"
            className="page-sections"
            tabIndex={-1}
          >

            {/* HOME */}

            <Home />

            {/* PROFESSIONAL KEYWORD BANNER */}

            <div
              className="word-banner"
              aria-hidden="true"
            >
              <motion.div
                className="word-banner-track"
                animate={
                  prefersReducedMotion || bannerPaused
                    ? { x: 0 }
                    : { x: [0, "-50%"] }
                }
                transition={
                  prefersReducedMotion || bannerPaused
                    ? { duration: 0 }
                    : {
                        duration: 45,
                        ease: "linear",
                        repeat: Infinity
                      }
                }
              >
                {[
                  ...bannerWords,
                  ...bannerWords
                ].map((word, index) => (
                  <span
                    className="word-banner-item"
                    key={`${word}-${index}`}
                  >
                    {word}
                  </span>
                ))}
              </motion.div>
            </div>

            {!prefersReducedMotion && (
              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  padding: "8px 16px"
                }}
              >
                <button
                  type="button"
                  className="word-banner-control"
                  onClick={() =>
                    setBannerPaused(
                      (previousValue) => !previousValue
                    )
                  }
                  style={{
                    border: "1px solid rgba(242, 181, 255, 0.25)",
                    borderRadius: "8px",
                    background: "transparent",
                    color: "#f2b5ff",
                    padding: "6px 10px",
                    fontFamily: "inherit",
                    fontSize: "0.72rem",
                    cursor: "pointer"
                  }}
                >
                  {bannerPaused
                    ? "Play scrolling banner"
                    : "Pause scrolling banner"}
                </button>
              </div>
            )}

            {/* ABOUT ME */}

            <About />

            {/* PROFESSIONAL & PERSONAL PROJECTS */}

            <Projects />

            {/* TECHNICAL & PROFESSIONAL SKILLS */}

            <Skills />

            {/* EDUCATION & CERTIFICATIONS */}

            <Credentials />

            {/* CONTACT */}

            <Contact />
          </main>

          {/* PORTFOLIO FOOTER */}

          <footer
            className="portfolio-footer"
            style={{
              position: "relative",
              zIndex: 1,
              padding: "32px 20px",
              marginTop: "24px",
              borderTop:
                "1px solid rgba(242, 181, 255, 0.12)",
              textAlign: "center"
            }}
          >
            <p
              style={{
                color: "#f2b5ff",
                fontSize: "1rem",
                fontWeight: 600,
                margin: "0 0 10px"
              }}
            >
              Tashyra Adams
            </p>

            <p
              style={{
                color: "#e5dcec",
                fontSize: "0.8rem",
                lineHeight: 1.7,
                margin: "0 0 18px"
              }}
            >
              Computer Science Graduate
              {" · "}
              Full-Stack Developer
              {" · "}
              Technology Professional
            </p>

            <nav
              aria-label="Footer navigation"
              className="portfolio-footer-navigation"
              style={{
                display: "flex",
                justifyContent: "center",
                flexWrap: "wrap",
                gap: "18px",
                marginBottom: "22px"
              }}
            >
              {[
                { label: "Home", href: "#home" },
                { label: "About", href: "#about" },
                { label: "Projects", href: "#projects" },
                { label: "Skills", href: "#skills" },
                {
                  label: "Credentials",
                  href: "#credentials"
                },
                { label: "Contact", href: "#contact" }
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  style={{
                    color: "#8ad7ff",
                    textDecoration: "none",
                    fontSize: "0.78rem"
                  }}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div
              className="portfolio-footer-socials"
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "18px",
                marginBottom: "22px"
              }}
            >
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={
                      social.external
                        ? "_blank"
                        : undefined
                    }
                    rel={
                      social.external
                        ? "noopener noreferrer"
                        : undefined
                    }
                    aria-label={
                      social.external
                        ? `${social.label} profile (opens in a new tab)`
                        : "Send me an email"
                    }
                    title={social.label}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: "38px",
                      height: "38px",
                      borderRadius: "50%",
                      border:
                        "1px solid rgba(242, 181, 255, 0.22)",
                      background:
                        "rgba(242, 181, 255, 0.04)",
                      color: "#f2b5ff",
                      fontSize: "1rem"
                    }}
                  >
                    <Icon aria-hidden="true" />
                  </a>
                );
              })}
            </div>

            <p
              style={{
                color: "#8ad7ff",
                fontSize: "0.75rem",
                margin: "0 0 8px"
              }}
            >
              Designed & developed by Tashyra Adams.
            </p>

            <p
              style={{
                color: "#b3a8bf",
                fontSize: "0.7rem",
                margin: 0
              }}
            >
              © {currentYear} Tashyra Adams.
              All rights reserved.
            </p>
          </footer>
        </>
      )}
    </div>
  );
};

export default App;
