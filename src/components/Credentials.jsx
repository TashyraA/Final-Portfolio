import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaAward, FaChevronLeft, FaChevronRight, FaGraduationCap, FaMedal } from "react-icons/fa6";
import Section from "./Section";

const degrees = [
  {
    title: "Bachelor of Science in Computer Science",
    institution: "Southern New Hampshire University",
    image: "/degree.png",
  }
];

const certificates = [
  {
    title: "CS50 Understanding Technology",
    institution: "Harvard University",
    image:
      "https://certificates.cs50.io/23468b27-0d82-4799-a7a0-b38a9bfb1cec.png?size=letter",
    detail: "A technology fundamentals certificate covering how modern systems, software, and networks fit together."
  },
  {
    title: "CS50 Introduction to Databases with SQL",
    institution: "Harvard University",
    image:
      "https://certificates.cs50.io/330c4a0c-be74-4f0f-9e6c-309021103626.png?size=letter",
    detail: "A database-focused certificate covering SQL querying, relational design, and working with structured data."
  },
  {
    title: "CS50 Introduction to Artificial Intelligence with Python",
    institution: "Harvard University",
    image:
      "https://certificates.cs50.io/3b8c8891-f759-464e-8d54-a7148c3646fa.png?size=letter",
    detail: "An AI-focused certificate covering search, optimization, machine learning, and Python-based problem solving."
  },
  {
    title: "CS50 Programming with Scratch",
    institution: "Harvard University",
    image:
      "https://certificates.cs50.io/5d307da2-3cde-44d7-9d78-544fda677c90.png?size=letter",
    detail: "A beginner-friendly programming certificate focused on logic, problem decomposition, and building interactive projects with Scratch."
  },
  {
    title: "CS50 Introduction to Computer Science",
    institution: "Harvard University",
    image:
      "https://certificates.cs50.io/8ab58035-e7f7-4f65-9cbf-8ebf95c13b9e.png?size=letter",
    detail: "A foundational computer science certificate covering algorithms, data structures, memory, and software engineering fundamentals."
  }
];

const awards = [
  {
    title: "President's List - Summer 2023",
    institution: "Southern New Hampshire University",
    image: "/S23.png",
    detail: "Academic honor for summer 2023."
  },
  {
    title: "President's List - Fall 2023",
    institution: "Southern New Hampshire University",
    image: "/F23.png",
    detail: "Academic honor for fall 2023."
  },
  {
    title: "President's List - Spring 2024",
    institution: "Southern New Hampshire University",
    image: "/S24.png",
    detail: "Academic honor for spring 2024."
  },
  {
    title: "President's List - Summer 2024",
    institution: "Southern New Hampshire University",
    image: "/SM24.jpg",
    detail: "Academic honor for summer 2024."
  },
  {
    title: "President's List - Spring 2025",
    institution: "Southern New Hampshire University",
    image: "/S25.jpg",
    detail: "Academic honor for spring 2025."
  },
  {
    title: "President's List - Fall 2025",
    institution: "Southern New Hampshire University",
    image: "/F25.jpg",
    detail: "Academic honor for fall 2025."
  },
  {
    title: "President's List - Spring 2026",
    institution: "Southern New Hampshire University",
    image: "/S26.jpg",
    detail: "Academic honor for spring 2026."
  }
];

const CarouselCard = ({
  icon: Icon,
  label,
  heading,
  items,
  activeIndex,
  onPrevious,
  onNext,
  previousLabel,
  nextLabel
}) => {
  const activeItem = items[activeIndex];

  return (
    <motion.article
      className="section-card credential-card credential-card--carousel"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, delay: 0.08 }}
    >
      <div className="credential-card-header">
        <span className="credential-icon">
          <Icon />
        </span>
        <div>
          <p className="card-label">{label}</p>
          <h3>{heading}</h3>
        </div>
      </div>

      <div className="credential-carousel-shell">
        <button
          type="button"
          className="credential-carousel-arrow credential-carousel-arrow--prev"
          onClick={onPrevious}
          aria-label={previousLabel}
        >
          <FaChevronRight />
        </button>

        <div className="credential-carousel-stage">
          <AnimatePresence mode="wait">
            <motion.div
              className="credential-item credential-item--certificate"
              key={activeItem.title}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35 }}
            >
              {activeItem.image ? (
                <div className="credential-certificate-media credential-certificate-media--wide">
                  <img src={activeItem.image} alt={activeItem.title} />
                </div>
              ) : (
                <div className="credential-certificate-media credential-certificate-media--placeholder credential-certificate-media--wide">
                  <p>{activeItem.title}</p>
                  <span>Image pending</span>
                </div>
              )}
              <p className="credential-title">{activeItem.title}</p>
              {activeItem.institution ? <p className="credential-meta">{activeItem.institution}</p> : null}
              {activeItem.detail ? <p>{activeItem.detail}</p> : null}
            </motion.div>
          </AnimatePresence>
        </div>

        <button
          type="button"
          className="credential-carousel-arrow credential-carousel-arrow--next"
          onClick={onNext}
          aria-label={nextLabel}
        >
          <FaChevronLeft />
        </button>
      </div>
    </motion.article>
  );
};

const Credentials = () => {
  const [activeCertificateIndex, setActiveCertificateIndex] = useState(0);
  const [activeAwardIndex, setActiveAwardIndex] = useState(0);

  const showPreviousCertificate = () => {
    setActiveCertificateIndex((currentIndex) =>
      currentIndex === 0 ? certificates.length - 1 : currentIndex - 1
    );
  };

  const showNextCertificate = () => {
    setActiveCertificateIndex((currentIndex) => (currentIndex + 1) % certificates.length);
  };

  const showPreviousAward = () => {
    setActiveAwardIndex((currentIndex) => (currentIndex === 0 ? awards.length - 1 : currentIndex - 1));
  };

  const showNextAward = () => {
    setActiveAwardIndex((currentIndex) => (currentIndex + 1) % awards.length);
  };

  return (
    <Section id="credentials" className="content-section">
      <div className="section-heading">
        <p className="section-kicker">Credentials</p>
        <h2>Academic Achievements</h2>
      </div>

      <div className="credentials-grid credentials-grid--carousel">
        <motion.article
          className="section-card credential-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <div className="credential-card-header">
            <span className="credential-icon">
              <FaGraduationCap />
            </span>
            <div>
              <p className="card-label">Degree</p>
              <h3>Education</h3>
            </div>
          </div>

          <div className="credential-list">
            {degrees.map((degree) => (
              <div className="credential-item" key={degree.title}>
                {degree.image ? (
                  <div className="credential-certificate-media">
                    <img src={degree.image} alt={degree.title} />
                  </div>
                ) : null}
                <p className="credential-title">{degree.title}</p>
                <p className="credential-meta">{degree.institution}</p>
                {degree.detail && <p>{degree.detail}</p>}
              </div>
            ))}
          </div>
        </motion.article>

        <CarouselCard
          icon={FaAward}
          label="Certificates"
          heading="Professional training"
          items={certificates}
          activeIndex={activeCertificateIndex}
          onPrevious={showPreviousCertificate}
          onNext={showNextCertificate}
          previousLabel="Show previous certificate"
          nextLabel="Show next certificate"
        />

        <CarouselCard
          icon={FaMedal}
          label="Awards and honors"
          heading="President's List"
          items={awards}
          activeIndex={activeAwardIndex}
          onPrevious={showPreviousAward}
          onNext={showNextAward}
          previousLabel="Show previous President's List honor"
          nextLabel="Show next President's List honor"
        />
      </div>
    </Section>
  );
};

export default Credentials;