
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import {
  FaFilePdf,
  FaDownload,
  FaChevronDown
} from "react-icons/fa6";

const navigationLinks = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills" },
  { label: "Education", id: "credentials" },
  { label: "Contact", id: "contact" }
];

const resumeLinks = [
  {
    label: "Software Development",
    description: "Software engineering and web development",
    href: "/Tashyra%20Adams_Resume.pdf",
    filename: "Tashyra Adams_Resume.pdf"
  },
  {
    label: "Technical Support & Implementation",
    description: "Application support and software implementation",
    href: "/Technical_Support.pdf",
    filename: "Technical_Support.pdf"
  },
  {
    label: "Business & Systems Analysis",
    description: "Business processes and systems analysis",
    href: "/Business_Systems_Analysis.pdf",
    filename: "Business_Systems_Analysis.pdf"
  }
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const navbarRef = useRef(null);
  const toggleRef = useRef(null);
  const resumeRef = useRef(null);
  const resumeToggleRef = useRef(null);

  const prefersReducedMotion = useReducedMotion();

  // CLOSE MOBILE MENU ON DESKTOP

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 980) {
        setMenuOpen(false);
      }

      setResumeOpen(false);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // CLOSE MENUS WHEN CLICKING OUTSIDE

  useEffect(() => {
    if (!menuOpen && !resumeOpen) {
      return;
    }

    const handleOutsideClick = (event) => {
      if (
        navbarRef.current &&
        !navbarRef.current.contains(event.target)
      ) {
        setMenuOpen(false);
        setResumeOpen(false);
        return;
      }

      if (
        resumeRef.current &&
        !resumeRef.current.contains(event.target)
      ) {
        setResumeOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key !== "Escape") {
        return;
      }

      if (resumeOpen) {
        setResumeOpen(false);
        resumeToggleRef.current?.focus();
        return;
      }

      if (menuOpen) {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener(
      "pointerdown",
      handleOutsideClick
    );

    document.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );

      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [menuOpen, resumeOpen]);

  // TRACK THE CURRENTLY VISIBLE SECTION

  useEffect(() => {
    let frameId = null;

    const updateActiveSection = () => {
      const scrollPosition =
        window.scrollY + window.innerHeight * 0.3;

      let currentSection = "home";

      navigationLinks.forEach((link) => {
        const section = document.getElementById(link.id);

        if (!section) {
          return;
        }

        const sectionTop =
          section.getBoundingClientRect().top +
          window.scrollY;

        if (scrollPosition >= sectionTop) {
          currentSection = link.id;
        }
      });

      const reachedBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 20;

      if (reachedBottom) {
        currentSection = "contact";
      }

      setActiveSection(currentSection);
    };

    const handleScroll = () => {
      if (frameId !== null) {
        return;
      }

      frameId = window.requestAnimationFrame(() => {
        updateActiveSection();
        frameId = null;
      });
    };

    updateActiveSection();

    window.addEventListener("scroll", handleScroll, {
      passive: true
    });

    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);

      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  // NAVIGATION HANDLERS

  const closeMenu = () => {
    setMenuOpen(false);
    setResumeOpen(false);
  };

  const handleNavigation = (sectionId) => {
    setActiveSection(sectionId);
    closeMenu();
  };

  const toggleMenu = () => {
    if (menuOpen) {
      setResumeOpen(false);
    }

    setMenuOpen((current) => !current);
  };

  const handleResumeDownload = () => {
    if (menuOpen) {
      toggleRef.current?.focus();
    } else {
      resumeToggleRef.current?.focus();
    }

    closeMenu();
  };

  return (
    <motion.nav
      ref={navbarRef}
      className={`navbar ${menuOpen ? "is-open" : ""}`}
      aria-label="Primary navigation"
      initial={
        prefersReducedMotion
          ? false
          : { y: -40, opacity: 0 }
      }
      animate={{
        y: 0,
        opacity: 1
      }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.6
      }}
    >
      {/* BRAND LOGO */}

      <a
        className="logo"
        href="#home"
        aria-label="Tashyra.IO — Return to home"
        onClick={() => handleNavigation("home")}
      >
        Tashyra.IO
      </a>

      {/* MOBILE MENU TOGGLE */}

      <button
        ref={toggleRef}
        type="button"
        className="navbar-toggle"
        aria-label={
          menuOpen
            ? "Close navigation menu"
            : "Open navigation menu"
        }
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={toggleMenu}
      >
        <span aria-hidden="true" />
        <span aria-hidden="true" />
        <span aria-hidden="true" />
      </button>

      {/* NAVIGATION LINKS */}

      <div
        id="primary-navigation"
        className="navbar-links"
      >
        {navigationLinks.map((link) => {
          const isActive = activeSection === link.id;

          return (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={
                isActive ? "is-active" : undefined
              }
              aria-current={
                isActive ? "location" : undefined
              }
              onClick={() =>
                handleNavigation(link.id)
              }
              style={{
                color: isActive
                  ? "#f2b5ff"
                  : undefined
              }}
            >
              {link.label}
            </a>
          );
        })}

        {/* RESUME DOWNLOAD DROPDOWN */}

        <details
          ref={resumeRef}
          className="navbar-resumes"
          open={resumeOpen}
        >
          <summary
            ref={resumeToggleRef}
            aria-controls="navbar-resume-menu"
            onClick={(event) => {
              event.preventDefault();

              setResumeOpen(
                (current) => !current
              );
            }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              cursor: "pointer",
              color: "#f2b5ff",
              listStyle: "none"
            }}
          >
            <span>Résumés</span>

            <FaChevronDown
              aria-hidden="true"
              style={{
                fontSize: "0.65rem",
                transform: resumeOpen
                  ? "rotate(180deg)"
                  : "rotate(0deg)",
                transition: prefersReducedMotion
                  ? "none"
                  : "transform 0.2s ease"
              }}
            />
          </summary>

          <div
            id="navbar-resume-menu"
            className="navbar-resume-menu"
          >
            <p
              className="navbar-resume-heading"
              style={{
                color: "#8ad7ff",
                fontSize: "0.68rem",
                letterSpacing: "0.08em",
                margin: "0 0 10px",
                padding: "4px 8px"
              }}
            >
              SELECT A RÉSUMÉ
            </p>

            {resumeLinks.map((resume) => (
              <a
                key={resume.href}
                href={resume.href}
                download={resume.filename}
                onClick={handleResumeDownload}
                aria-label={`Download ${resume.label} résumé as PDF`}
                className="navbar-resume-link"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px",
                  borderRadius: "8px",
                  textDecoration: "none"
                }}
              >
                <FaFilePdf
                  aria-hidden="true"
                  style={{
                    color: "#f2b5ff",
                    fontSize: "1.1rem",
                    flexShrink: 0
                  }}
                />

                <span
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "5px",
                    flex: 1,
                    minWidth: 0
                  }}
                >
                  <span
                    style={{
                      color: "#f2b5ff",
                      fontSize: "0.8rem",
                      fontWeight: 600,
                      lineHeight: 1.4
                    }}
                  >
                    {resume.label}
                  </span>

                  <span
                    style={{
                      color: "#b3a8bf",
                      fontSize: "0.68rem",
                      lineHeight: 1.5,
                      whiteSpace: "normal"
                    }}
                  >
                    {resume.description}
                  </span>
                </span>

                <FaDownload
                  aria-hidden="true"
                  style={{
                    color: "#8ad7ff",
                    fontSize: "0.75rem",
                    flexShrink: 0
                  }}
                />
              </a>
            ))}

            <p
              style={{
                margin: "10px 8px 4px",
                color: "#b3a8bf",
                fontSize: "0.65rem"
              }}
            >
              PDF documents · Direct download
            </p>
          </div>
        </details>
      </div>
    </motion.nav>
  );
};

export default Navbar;
