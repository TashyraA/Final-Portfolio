
import Section from "./Section";
import {
  AnimatePresence,
  motion,
  useReducedMotion
} from "framer-motion";
import { useState } from "react";

const aboutCards = [
  {
    label: "Who I Am",
    heading: "Who I Am",
    renderBody: () => (
      <>
        <p>
          I’m Tashyra, a full-stack web developer and Computer
          Science graduate from Southern New Hampshire University.
          I combine technical problem-solving, creative design,
          and real-world business experience to build digital
          solutions that are as functional as they are visually
          engaging.
        </p>

        <p>
          My experience extends beyond academic projects. I’ve
          developed and deployed a full-stack business platform
          featuring appointment scheduling, administrative tools,
          secure payment processing, database integration, and
          automated email communications.
        </p>

        <p>
          I enjoy bringing ideas to life, whether that means
          developing an application from the ground up, improving
          an existing system, or helping a business establish
          its online presence.
        </p>
      </>
    )
  },
  {
    label: "Professional Background",
    heading: "Professional Background",
    renderBody: () => (
      <>
        <p>
          My professional background spans technical support,
          healthcare coordination, fraud operations, and
          customer-focused business processes.
        </p>

        <p>
          Through these roles, I’ve gained experience troubleshooting
          software, supporting scheduling systems, investigating
          complex issues, coordinating workflows, and navigating
          multiple business applications.
        </p>

        <p>
          These experiences give me a practical perspective on
          technology. I understand how software affects everyday
          operations, how important reliable systems are, and
          why understanding the user is just as important as
          understanding the code.
        </p>
      </>
    )
  },
  {
    label: "What I Care About",
    heading: "What I Care About",
    renderBody: () => (
      <>
        <p>
          <strong>Clarity and accessibility</strong>
          <br />
          Technology should make life easier, not more complicated.
          I prioritize intuitive navigation, responsive layouts,
          readable interfaces, and thoughtful user experiences.
        </p>

        <p>
          <strong>Authentic experiences</strong>
          <br />
          I believe digital products should feel personal and
          intentional rather than generic. My signature Soft Neon
          Princess Futurism aesthetic blends feminine, futuristic
          visuals with practical usability.
        </p>

        <p>
          <strong>Reliability and purpose</strong>
          <br />
          A beautiful interface means little if the functionality
          behind it cannot be trusted. I care about building
          experiences that are dependable, maintainable, and
          designed around real needs.
        </p>
      </>
    )
  },
  {
    label: "How I Work",
    heading: "How I Work",
    renderBody: () => (
      <>
        <p>
          <strong>Understand before building</strong>
          <br />
          I start by identifying the problem, understanding
          requirements, and considering the people who will
          use the finished product.
        </p>

        <p>
          <strong>Methodical and collaborative</strong>
          <br />
          I break complex challenges into manageable steps,
          communicate clearly, use version control, and refine
          my work through testing, debugging, and feedback.
        </p>

        <p>
          <strong>Full-stack mindset</strong>
          <br />
          From responsive React interfaces to REST APIs,
          database design, authentication, payment integrations,
          and deployment, I consider how each layer contributes
          to a secure and reliable application.
        </p>
      </>
    )
  },
  {
    label: "Beyond the Code",
    heading: "Beyond the Code",
    renderBody: () => (
      <>
        <p>
          For me, development is about more than writing code.
          It’s about turning ideas into practical solutions,
          simplifying complicated processes, and creating
          opportunities through technology.
        </p>

        <p>
          I’m particularly interested in helping small businesses
          establish a professional digital presence and build
          tools that support their everyday operations.
        </p>

        <p>
          I’m committed to continuous learning and exploring
          new technologies. Whether I’m working independently,
          collaborating with a team, or developing a solution
          for a client, I bring curiosity, adaptability,
          attention to detail, and a genuine passion for
          problem-solving.
        </p>
      </>
    )
  }
];

const About = () => {
  const [activeAboutIndex, setActiveAboutIndex] = useState(0);
  const [swipeDirection, setSwipeDirection] = useState(1);

  const prefersReducedMotion = useReducedMotion();

  const paginateAboutCards = () => {
    setSwipeDirection(1);

    setActiveAboutIndex(
      (currentIndex) => (currentIndex + 1) % aboutCards.length
    );
  };

  const activeAboutCard = aboutCards[activeAboutIndex];

  const nextAboutCard =
    aboutCards[(activeAboutIndex + 1) % aboutCards.length];

  const cardVariants = {
    enter: (direction) =>
      prefersReducedMotion
        ? {
            opacity: 1
          }
        : {
            x: direction > 0 ? 120 : -120,
            y: 16,
            rotateX: -16,
            rotateY: direction > 0 ? 18 : -18,
            rotateZ: direction > 0 ? 4 : -4,
            opacity: 0,
            scale: 0.9,
            filter: "blur(3px)"
          },

    center: {
      x: 0,
      y: 0,
      rotateX: 0,
      rotateY: 0,
      rotateZ: 0,
      opacity: 1,
      scale: 1,
      filter: "blur(0px)"
    },

    exit: (direction) =>
      prefersReducedMotion
        ? {
            opacity: 1
          }
        : {
            x: direction > 0 ? -120 : 120,
            y: -16,
            rotateX: 12,
            rotateY: direction > 0 ? -18 : 18,
            rotateZ: direction > 0 ? -4 : 4,
            opacity: 0,
            scale: 0.9,
            filter: "blur(3px)"
          }
  };

  return (
    <Section id="about" className="content-section">
      <div className="section-heading">
        <h2 className="about-title">About Me</h2>
      </div>

      <div className="about-grid">
        <motion.div
          className="about-photo-frame"
          initial={
            prefersReducedMotion
              ? false
              : { opacity: 0, x: -24 }
          }
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{
            once: true,
            amount: 0.3
          }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.6
          }}
        >
          <div
            className="about-photo-glow"
            aria-hidden="true"
          />

          <div className="about-photo-shell">
            <img
              className="about-photo-image"
              src="/thumbnail.jpg"
              alt="Portrait of Tashyra Adams"
              loading="lazy"
              decoding="async"
            />
          </div>
        </motion.div>

        <div className="about-copy">
          <div
            className="about-carousel"
            role="region"
            aria-roledescription="carousel"
            aria-label="Learn more about me"
          >
            <div className="about-carousel-body">
              <div className="about-carousel-stage">
                <AnimatePresence
                  mode="wait"
                  custom={swipeDirection}
                >
                  <motion.article
                    className="section-card about-card about-card--carousel"
                    key={activeAboutCard.heading}
                    custom={swipeDirection}
                    variants={cardVariants}
                    initial={
                      prefersReducedMotion ? false : "enter"
                    }
                    animate="center"
                    exit="exit"
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.26,
                      ease: [0.18, 1, 0.32, 1]
                    }}
                    aria-roledescription="slide"
                    aria-label={`${activeAboutCard.heading}, ${
                      activeAboutIndex + 1
                    } of ${aboutCards.length}`}
                    aria-live="polite"
                  >
                    <p className="card-label">
                      {activeAboutCard.label}
                    </p>

                    {activeAboutCard.renderBody()}
                  </motion.article>
                </AnimatePresence>

                <motion.article
                  className="section-card about-card about-card--peek"
                  aria-hidden="true"
                  initial={false}
                  animate={{
                    opacity: 0.96,
                    scale: 0.94,
                    y: 34,
                    rotateX: 10,
                    rotateZ: -2,
                    filter: "blur(0px)"
                  }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.22,
                    ease: [0.18, 1, 0.32, 1]
                  }}
                >
                  <p className="card-label">
                    {nextAboutCard.label}
                  </p>

                  {nextAboutCard.renderBody()}
                </motion.article>
              </div>

              <button
                type="button"
                className="about-carousel-arrow"
                aria-label={`Next about card: ${nextAboutCard.label}`}
                onClick={paginateAboutCards}
              >
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default About;
