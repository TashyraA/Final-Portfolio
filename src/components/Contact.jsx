
import { motion, useReducedMotion } from "framer-motion";
import {
  FaEnvelope,
  FaLinkedin,
  FaGithub,
  FaBriefcase,
  FaLaptopCode,
  FaCheck,
  FaArrowUpRightFromSquare
} from "react-icons/fa6";

import Section from "./Section";

const EMAIL = "Tashyra.adams@yahoo.com";

const socialLinks = [
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/tashyraadams/",
    icon: FaLinkedin
  },
  {
    label: "GitHub",
    url: "https://github.com/TashyraA",
    icon: FaGithub
  }
];

const opportunities = [
  {
    id: "employment",
    icon: FaBriefcase,
    label: "FOR EMPLOYERS & RECRUITERS",
    title: "Career Opportunities",
    description:
      "I'm seeking remote technology opportunities where I can contribute my technical knowledge, analytical thinking, professional experience, and passion for solving real-world problems.",
    items: [
      "Software & Full-Stack Development",
      "Technical & Application Support",
      "Software Implementation",
      "Business & Systems Analysis"
    ],
    button: "Discuss an Opportunity",
    subject: "Career Opportunity - Portfolio Inquiry",
    color: "#8ad7ff"
  },
  {
    id: "freelance",
    icon: FaLaptopCode,
    label: "FOR BUSINESSES & ENTREPRENEURS",
    title: "Freelance Development",
    description:
      "Need a professional website or a custom digital solution for your business? I help turn ideas into functional, responsive, and thoughtfully designed online experiences.",
    items: [
      "Custom Website Design & Development",
      "Online Booking & Payment Integration",
      "Business Dashboards & Automation",
      "SEO & Website Improvements"
    ],
    button: "Discuss Your Project",
    subject: "Website Development - Project Inquiry",
    color: "#f2b5ff"
  }
];

const createEmailLink = (subject) => {
  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;
};

const OpportunityCard = ({ opportunity }) => {
  const Icon = opportunity.icon;

  return (
    <article
      className={`contact-opportunity contact-opportunity--${opportunity.id}`}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        minWidth: 0,
        padding: "24px",
        borderRadius: "16px",
        border: `1px solid ${opportunity.color}30`,
        background: `${opportunity.color}06`
      }}
    >
      <div
        style={{
          display: "grid",
          placeItems: "center",
          width: "46px",
          height: "46px",
          borderRadius: "12px",
          background: `${opportunity.color}12`,
          border: `1px solid ${opportunity.color}30`,
          color: opportunity.color,
          marginBottom: "18px"
        }}
      >
        <Icon
          aria-hidden="true"
          style={{ fontSize: "1.15rem" }}
        />
      </div>

      <p
        className="card-label"
        style={{
          color: opportunity.color,
          fontSize: "0.68rem",
          letterSpacing: "0.1em",
          marginBottom: "10px"
        }}
      >
        {opportunity.label}
      </p>

      <h3
        style={{
          fontSize: "1.35rem",
          lineHeight: 1.4,
          margin: "0 0 12px"
        }}
      >
        {opportunity.title}
      </h3>

      <p
        style={{
          fontSize: "0.85rem",
          lineHeight: 1.8,
          margin: "0 0 18px",
          color: "#e5dcec"
        }}
      >
        {opportunity.description}
      </p>

      <ul
        style={{
          listStyle: "none",
          padding: 0,
          margin: "0 0 24px",
          display: "grid",
          gap: "12px"
        }}
      >
        {opportunity.items.map((item) => (
          <li
            key={item}
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "10px",
              fontSize: "0.8rem",
              lineHeight: 1.6
            }}
          >
            <FaCheck
              aria-hidden="true"
              style={{
                color: opportunity.color,
                fontSize: "0.7rem",
                flexShrink: 0,
                marginTop: "5px"
              }}
            />

            <span>{item}</span>
          </li>
        ))}
      </ul>

      <a
        className="btn secondary contact-opportunity-button"
        href={createEmailLink(opportunity.subject)}
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "10px",
          marginTop: "auto",
          borderColor: `${opportunity.color}50`,
          color: opportunity.color
        }}
      >
        {opportunity.button}

        <FaArrowUpRightFromSquare
          aria-hidden="true"
          style={{ fontSize: "0.7rem" }}
        />
      </a>
    </article>
  );
};

const Contact = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section
      id="contact"
      className="content-section contact-section"
    >
      <motion.div
        className="contact-card contact-card--glow"
        initial={
          prefersReducedMotion
            ? false
            : { opacity: 0, y: 26 }
        }
        whileInView={{
          opacity: 1,
          y: 0
        }}
        viewport={{
          once: true,
          amount: 0.15
        }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.6
        }}
        whileHover={
          prefersReducedMotion
            ? undefined
            : { y: -4 }
        }
      >
        <div className="contact-copy">

          {/* INTRODUCTION */}

          <p className="section-kicker">
            Contact
          </p>

          <h2>
            Let&apos;s Build Something Together
          </h2>

          <p className="section-text">
            I&apos;m open to remote technology opportunities,
            freelance projects, and meaningful collaborations.
            Whether it&apos;s developing full-stack applications,
            solving technical challenges, or bringing a business
            idea to life, I&apos;m passionate about creating
            solutions that make a real impact.
          </p>

          {/* AVAILABILITY */}

          <div
            className="contact-availability"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "9px",
              margin: "18px 0",
              padding: "8px 14px",
              borderRadius: "30px",
              border:
                "1px solid rgba(158, 240, 200, 0.22)",
              background:
                "rgba(158, 240, 200, 0.06)",
              color: "#9ef0c8",
              fontSize: "0.75rem",
              fontWeight: 500
            }}
          >
            <span
              aria-hidden="true"
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "#9ef0c8",
                boxShadow: "0 0 10px #9ef0c8",
                flexShrink: 0
              }}
            />

            Open to Remote Opportunities & Freelance Projects
          </div>

          {/* OPPORTUNITY CARDS */}

          <div
            className="contact-opportunities"
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
              gap: "18px",
              margin: "20px 0 30px"
            }}
          >
            {opportunities.map((opportunity) => (
              <OpportunityCard
                key={opportunity.id}
                opportunity={opportunity}
              />
            ))}
          </div>

          {/* CONTACT INFORMATION */}

          <div className="contact-points">
            <div className="contact-point">
              <span className="contact-point-label">
                Location
              </span>

              <span>
                Ohio, United States · Remote
              </span>
            </div>

            <div className="contact-point">
              <span className="contact-point-label">
                Response Time
              </span>

              <span>
                Usually within 1 to 2 business days
              </span>
            </div>

            <div className="contact-point">
              <span className="contact-point-label">
                Availability
              </span>

              <span>
                Remote employment and freelance projects
              </span>
            </div>
          </div>

          {/* DIRECT EMAIL */}

          <div
            className="contact-direct"
            style={{
              marginTop: "28px",
              paddingTop: "24px",
              borderTop:
                "1px solid rgba(242, 181, 255, 0.15)"
            }}
          >
            <p
              className="card-label"
              style={{ marginBottom: "10px" }}
            >
              CONNECT WITH ME
            </p>

            {/* EMAIL & SOCIAL LINKS */}

            <div
              className="contact-actions"
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "12px"
              }}
            >
              <a
                className="btn primary contact-email-button"
                href={createEmailLink("Portfolio Inquiry")}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "9px"
                }}
              >
                <FaEnvelope aria-hidden="true" />

                Email Me
              </a>

              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    className="btn secondary contact-social-button"
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit my ${social.label} profile in a new tab`}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "9px"
                    }}
                  >
                    <Icon aria-hidden="true" />

                    {social.label}

                    <FaArrowUpRightFromSquare
                      aria-hidden="true"
                      style={{
                        fontSize: "0.65rem"
                      }}
                    />
                  </a>
                );
              })}
            </div>
          </div>

          {/* CLOSING MESSAGE */}

          <p
            className="contact-closing"
            style={{
              marginTop: "28px",
              color: "#8ad7ff",
              fontSize: "0.8rem",
              lineHeight: 1.7,
              fontStyle: "italic"
            }}
          >
            Great ideas start with a conversation.
            I look forward to hearing from you.
          </p>
        </div>
      </motion.div>
    </Section>
  );
};

export default Contact;
