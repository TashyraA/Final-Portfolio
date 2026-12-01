
import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion
} from "framer-motion";

import {
  FaAward,
  FaChevronLeft,
  FaChevronRight,
  FaGraduationCap,
  FaMedal,
  FaArrowUpRightFromSquare
} from "react-icons/fa6";

import Section from "./Section";

const degrees = [
  {
    title: "Bachelor of Science in Computer Science",
    institution: "Southern New Hampshire University",
    image: "/degree.png",
    graduation: "July 2026",
    gpa: "3.6",
    detail:
      "Completed a comprehensive Computer Science program with coursework in software engineering, full-stack development, database systems, algorithms, data structures, and application development."
  }
];

const certificates = [
  {
    title: "CS50 Introduction to Computer Science",
    institution: "Harvard University",
    image:
      "https://certificates.cs50.io/8ab58035-e7f7-4f65-9cbf-8ebf95c13b9e.png?size=letter",
    verification:
      "https://certificates.cs50.io/8ab58035-e7f7-4f65-9cbf-8ebf95c13b9e",
    detail:
      "Computer science fundamentals, algorithms, data structures, memory management, programming, and computational problem-solving."
  },
  {
    title: "CS50 Introduction to Artificial Intelligence with Python",
    institution: "Harvard University",
    image:
      "https://certificates.cs50.io/3b8c8891-f759-464e-8d54-a7148c3646fa.png?size=letter",
    verification:
      "https://certificates.cs50.io/3b8c8891-f759-464e-8d54-a7148c3646fa",
    detail:
      "Artificial intelligence concepts including search algorithms, optimization, machine learning, and Python-based problem-solving."
  },
  {
    title: "CS50 Introduction to Databases with SQL",
    institution: "Harvard University",
    image:
      "https://certificates.cs50.io/330c4a0c-be74-4f0f-9e6c-309021103626.png?size=letter",
    verification:
      "https://certificates.cs50.io/330c4a0c-be74-4f0f-9e6c-309021103626",
    detail:
      "Relational database design, SQL querying, data modeling, database relationships, and structured data management."
  },
  {
    title: "CS50 Understanding Technology",
    institution: "Harvard University",
    image:
      "https://certificates.cs50.io/23468b27-0d82-4799-a7a0-b38a9bfb1cec.png?size=letter",
    verification:
      "https://certificates.cs50.io/23468b27-0d82-4799-a7a0-b38a9bfb1cec",
    detail:
      "Foundational technology concepts covering computer systems, software, networking, internet technologies, and digital security."
  },
  {
    title: "CS50 Programming with Scratch",
    institution: "Harvard University",
    image:
      "https://certificates.cs50.io/5d307da2-3cde-44d7-9d78-544fda677c90.png?size=letter",
    verification:
      "https://certificates.cs50.io/5d307da2-3cde-44d7-9d78-544fda677c90",
    detail:
      "Visual programming, computational thinking, problem decomposition, conditional logic, and interactive application development."
  }
];

const awards = [
  {
    title: "President's List — Spring 2026",
    institution: "Southern New Hampshire University",
    image: "/S26.jpg",
    detail:
      "Recognized for outstanding academic achievement during the Spring 2026 academic term."
  },
  {
    title: "President's List — Fall 2025",
    institution: "Southern New Hampshire University",
    image: "/F25.jpg",
    detail:
      "Recognized for outstanding academic achievement during the Fall 2025 academic term."
  },
  {
    title: "President's List — Spring 2025",
    institution: "Southern New Hampshire University",
    image: "/S25.jpg",
    detail:
      "Recognized for outstanding academic achievement during the Spring 2025 academic term."
  },
  {
    title: "President's List — Summer 2024",
    institution: "Southern New Hampshire University",
    image: "/SM24.jpg",
    detail:
      "Recognized for outstanding academic achievement during the Summer 2024 academic term."
  },
  {
    title: "President's List — Spring 2024",
    institution: "Southern New Hampshire University",
    image: "/S24.png",
    detail:
      "Recognized for outstanding academic achievement during the Spring 2024 academic term."
  },
  {
    title: "President's List — Fall 2023",
    institution: "Southern New Hampshire University",
    image: "/F23.png",
    detail:
      "Recognized for outstanding academic achievement during the Fall 2023 academic term."
  },
  {
    title: "President's List — Summer 2023",
    institution: "Southern New Hampshire University",
    image: "/S23.png",
    detail:
      "Recognized for outstanding academic achievement during the Summer 2023 academic term."
  }
];

const credentialLinkStyle = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "8px",
  padding: "9px 14px",
  marginTop: "12px",
  borderRadius: "8px",
  border: "1px solid rgba(242, 181, 255, 0.25)",
  background: "rgba(242, 181, 255, 0.06)",
  color: "#f2b5ff",
  textDecoration: "none",
  fontSize: "0.75rem",
  fontWeight: 500
};

const CredentialImage = ({
  item,
  wide = false
}) => {
  const [imageFailed, setImageFailed] = useState(false);

  const mediaClass = [
    "credential-certificate-media",
    wide ? "credential-certificate-media--wide" : ""
  ]
    .filter(Boolean)
    .join(" ");

  if (!item.image || imageFailed) {
    return (
      <div
        className={`${mediaClass} credential-certificate-media--placeholder`}
      >
        <FaAward
          aria-hidden="true"
          style={{
            color: "#f2b5ff",
            fontSize: "2rem"
          }}
        />

        <p>{item.title}</p>

        <span>
          {imageFailed
            ? "Image currently unavailable"
            : "Credential image unavailable"}
        </span>
      </div>
    );
  }

  return (
    <div className={mediaClass}>
      <a
        href={item.image}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View full-size ${item.title} in a new tab`}
        title="Click to view full-size credential"
        style={{
          display: "block",
          width: "100%",
          height: "100%",
          cursor: "zoom-in"
        }}
      >
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          decoding="async"
          onError={() => setImageFailed(true)}
          style={{
            display: "block",
            width: "100%",
            height: "100%",
            objectFit: "contain"
          }}
        />
      </a>
    </div>
  );
};

const CarouselCard = ({
  icon: Icon,
  label,
  heading,
  items,
  activeIndex,
  onPrevious,
  onNext,
  onSelect,
  previousLabel,
  nextLabel
}) => {
  const prefersReducedMotion = useReducedMotion();

  const activeItem = items[activeIndex];

  if (!activeItem) {
    return null;
  }

  return (
    <motion.article
      className="section-card credential-card credential-card--carousel"
      aria-label={heading}
      initial={
        prefersReducedMotion
          ? false
          : { opacity: 0, y: 24 }
      }
      whileInView={{
        opacity: 1,
        y: 0
      }}
      viewport={{
        once: true,
        amount: 0.25
      }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.55,
        delay: prefersReducedMotion ? 0 : 0.08
      }}
    >
      <div className="credential-card-header">
        <span
          className="credential-icon"
          aria-hidden="true"
        >
          <Icon />
        </span>

        <div>
          <p className="card-label">
            {label}
          </p>

          <h3>{heading}</h3>
        </div>
      </div>

      {/* CAROUSEL COUNTER */}

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "10px",
          margin: "12px 0",
          color: "#8ad7ff",
          fontSize: "0.72rem"
        }}
      >
        <span>
          {items.length} achievements
        </span>

        <span
          aria-live="polite"
          aria-atomic="true"
        >
          {activeIndex + 1} / {items.length}
        </span>
      </div>

      {/* CAROUSEL */}

      <div
        className="credential-carousel-shell"
        role="group"
        aria-roledescription="carousel"
        aria-label={heading}
      >
        <button
          type="button"
          className="credential-carousel-arrow credential-carousel-arrow--prev"
          onClick={onPrevious}
          aria-label={previousLabel}
          disabled={items.length <= 1}
        >
          <FaChevronLeft aria-hidden="true" />
        </button>

        <div className="credential-carousel-stage">
          <AnimatePresence
            mode="wait"
            initial={false}
          >
            <motion.div
              className="credential-item credential-item--certificate"
              key={activeItem.title}
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, x: 16 }
              }
              animate={{
                opacity: 1,
                x: 0
              }}
              exit={{
                opacity: 0,
                x: prefersReducedMotion ? 0 : -16
              }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.3
              }}
            >
              <CredentialImage
                item={activeItem}
                wide
              />

              <p className="credential-title">
                {activeItem.title}
              </p>

              {activeItem.institution && (
                <p className="credential-meta">
                  {activeItem.institution}
                </p>
              )}

              {activeItem.detail && (
                <p
                  style={{
                    fontSize: "0.85rem",
                    lineHeight: 1.7
                  }}
                >
                  {activeItem.detail}
                </p>
              )}

              {activeItem.verification && (
                <a
                  href={activeItem.verification}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={credentialLinkStyle}
                >
                  Verify Certificate

                  <FaArrowUpRightFromSquare
                    aria-hidden="true"
                    style={{
                      fontSize: "0.65rem"
                    }}
                  />
                </a>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <button
          type="button"
          className="credential-carousel-arrow credential-carousel-arrow--next"
          onClick={onNext}
          aria-label={nextLabel}
          disabled={items.length <= 1}
        >
          <FaChevronRight aria-hidden="true" />
        </button>
      </div>

      {/* CAROUSEL NAVIGATION DOTS */}

      <div
        className="credential-carousel-pagination"
        role="group"
        aria-label={`Select ${heading} achievement`}
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "4px",
          marginTop: "18px"
        }}
      >
        {items.map((item, index) => (
          <button
            key={item.title}
            type="button"
            onClick={() => onSelect(index)}
            aria-label={`View ${item.title}`}
            aria-pressed={index === activeIndex}
            title={item.title}
            style={{
              display: "grid",
              placeItems: "center",
              width: "28px",
              height: "28px",
              padding: 0,
              border: 0,
              background: "transparent",
              cursor: "pointer"
            }}
          >
            <span
              aria-hidden="true"
              style={{
                display: "block",
                width:
                  index === activeIndex
                    ? "20px"
                    : "8px",
                height: "8px",
                borderRadius: "20px",
                background:
                  index === activeIndex
                    ? "#f2b5ff"
                    : "rgba(242, 181, 255, 0.25)",
                boxShadow:
                  index === activeIndex
                    ? "0 0 10px rgba(242, 181, 255, 0.45)"
                    : "none",
                transition: prefersReducedMotion
                  ? "none"
                  : "width 0.2s, background 0.2s"
              }}
            />
          </button>
        ))}
      </div>
    </motion.article>
  );
};

const Credentials = () => {
  const prefersReducedMotion = useReducedMotion();

  const [
    activeCertificateIndex,
    setActiveCertificateIndex
  ] = useState(0);

  const [
    activeAwardIndex,
    setActiveAwardIndex
  ] = useState(0);

  const showPreviousCertificate = () => {
    setActiveCertificateIndex(
      (currentIndex) =>
        (currentIndex - 1 + certificates.length) %
        certificates.length
    );
  };

  const showNextCertificate = () => {
    setActiveCertificateIndex(
      (currentIndex) =>
        (currentIndex + 1) % certificates.length
    );
  };

  const showPreviousAward = () => {
    setActiveAwardIndex(
      (currentIndex) =>
        (currentIndex - 1 + awards.length) %
        awards.length
    );
  };

  const showNextAward = () => {
    setActiveAwardIndex(
      (currentIndex) =>
        (currentIndex + 1) % awards.length
    );
  };

  const academicStats = [
    {
      value: "3.6",
      label: "Cumulative GPA",
      color: "#f2b5ff"
    },
    {
      value: certificates.length,
      label: "Harvard CS50 Certificates",
      color: "#8ad7ff"
    },
    {
      value: awards.length,
      label: "President's List Honors",
      color: "#9ef0c8"
    }
  ];

  return (
    <Section
      id="credentials"
      className="content-section"
    >
      {/* SECTION HEADING */}

      <div className="section-heading">
        <p className="section-kicker">
          Education & Credentials
        </p>

        <h2>
          Academic Excellence & Continuous Learning
        </h2>

        <p
          style={{
            maxWidth: "760px",
            lineHeight: 1.7
          }}
        >
          My academic background reflects a commitment
          to continuous learning, technical growth,
          and professional development. From earning
          my Computer Science degree to completing
          Harvard CS50 coursework, I continue to
          strengthen my knowledge and apply it to
          real-world technology solutions.
        </p>
      </div>

      {/* ACADEMIC ACHIEVEMENT SUMMARY */}

      <motion.div
        className="credential-stats"
        initial={
          prefersReducedMotion
            ? false
            : { opacity: 0, y: 18 }
        }
        whileInView={{
          opacity: 1,
          y: 0
        }}
        viewport={{
          once: true
        }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.5
        }}
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(min(100%, 180px), 1fr))",
          gap: "14px",
          margin: "24px 0 32px"
        }}
      >
        {academicStats.map((stat) => (
          <div
            key={stat.label}
            className="credential-stat"
            style={{
              padding: "22px 16px",
              textAlign: "center",
              borderRadius: "14px",
              border: `1px solid ${stat.color}33`,
              background: `${stat.color}08`
            }}
          >
            <p
              style={{
                margin: "0 0 8px",
                color: stat.color,
                fontSize: "2rem",
                fontWeight: 600,
                lineHeight: 1.2
              }}
            >
              {stat.value}
            </p>

            <p
              style={{
                margin: 0,
                color: "#e5dcec",
                fontSize: "0.8rem",
                lineHeight: 1.5
              }}
            >
              {stat.label}
            </p>
          </div>
        ))}
      </motion.div>

      {/* CREDENTIAL CARDS */}

      <div className="credentials-grid credentials-grid--carousel">
        {/* EDUCATION */}

        <motion.article
          className="section-card credential-card"
          initial={
            prefersReducedMotion
              ? false
              : { opacity: 0, y: 24 }
          }
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true,
            amount: 0.25
          }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.55
          }}
        >
          <div className="credential-card-header">
            <span
              className="credential-icon"
              aria-hidden="true"
            >
              <FaGraduationCap />
            </span>

            <div>
              <p className="card-label">
                University Degree
              </p>

              <h3>Education</h3>
            </div>
          </div>

          <div className="credential-list">
            {degrees.map((degree) => (
              <div
                className="credential-item"
                key={degree.title}
              >
                <CredentialImage item={degree} />

                <p className="credential-title">
                  {degree.title}
                </p>

                <p className="credential-meta">
                  {degree.institution}
                </p>

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "8px",
                    margin: "14px 0"
                  }}
                >
                  <span
                    style={{
                      padding: "6px 10px",
                      borderRadius: "20px",
                      border:
                        "1px solid rgba(158, 240, 200, 0.22)",
                      background:
                        "rgba(158, 240, 200, 0.06)",
                      color: "#9ef0c8",
                      fontSize: "0.72rem"
                    }}
                  >
                    Graduated {degree.graduation}
                  </span>

                  <span
                    style={{
                      padding: "6px 10px",
                      borderRadius: "20px",
                      border:
                        "1px solid rgba(242, 181, 255, 0.22)",
                      background:
                        "rgba(242, 181, 255, 0.06)",
                      color: "#f2b5ff",
                      fontSize: "0.72rem"
                    }}
                  >
                    GPA: {degree.gpa}
                  </span>
                </div>

                {degree.detail && (
                  <p
                    style={{
                      fontSize: "0.85rem",
                      lineHeight: 1.7
                    }}
                  >
                    {degree.detail}
                  </p>
                )}

                <div
                  style={{
                    marginTop: "16px"
                  }}
                >
                  <p
                    className="card-label"
                    style={{
                      marginBottom: "8px"
                    }}
                  >
                    AREAS OF STUDY
                  </p>

                  <ul
                    style={{
                      paddingLeft: "18px",
                      margin: 0,
                      fontSize: "0.8rem",
                      lineHeight: 1.9
                    }}
                  >
                    <li>Software Engineering</li>
                    <li>Full-Stack Development</li>
                    <li>Database Systems</li>
                    <li>Algorithms & Data Structures</li>
                    <li>Computer Systems & Networks</li>
                    <li>Object-Oriented Programming</li>
                  </ul>
                </div>

                <a
                  href={degree.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={credentialLinkStyle}
                >
                  View Degree

                  <FaArrowUpRightFromSquare
                    aria-hidden="true"
                    style={{
                      fontSize: "0.65rem"
                    }}
                  />
                </a>
              </div>
            ))}
          </div>
        </motion.article>

        {/* HARVARD CS50 CERTIFICATES */}

        <CarouselCard
          icon={FaAward}
          label="Continuing Education"
          heading="Harvard CS50 Certificates"
          items={certificates}
          activeIndex={activeCertificateIndex}
          onPrevious={showPreviousCertificate}
          onNext={showNextCertificate}
          onSelect={setActiveCertificateIndex}
          previousLabel="Show previous certificate"
          nextLabel="Show next certificate"
        />

        {/* ACADEMIC HONORS */}

        <CarouselCard
          icon={FaMedal}
          label="Academic Recognition"
          heading="President's List Honors"
          items={awards}
          activeIndex={activeAwardIndex}
          onPrevious={showPreviousAward}
          onNext={showNextAward}
          onSelect={setActiveAwardIndex}
          previousLabel="Show previous President's List honor"
          nextLabel="Show next President's List honor"
        />
      </div>
    </Section>
  );
};

export default Credentials;
