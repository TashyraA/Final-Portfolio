import Section from "./Section";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

const aboutCards = [
  {
    label: "About",
    heading: "About",
    renderBody: () => (
      <>
        <p>
          I’m Tashyra, a full-stack developer with a Computer Science degree from SNHU and a serious love for
          building interfaces that <em>feel</em> as good as they look. My work sits at the intersection of clean
          engineering and expressive design—every project is an opportunity to make something intuitive, fast, and
          visually alive.
        </p>
        <p>
          Over the course of my SNHU program, I’ve built and refined real, working artifacts across software
          engineering, algorithms, databases, and game development. I’ve worked with the MERN stack for full-stack
          web apps, implemented data structures and problem-solving in Java and Python, and explored interactive
          experiences through Unreal Engine. That background means I’m comfortable moving from front-end polish to
          backend logic, and from database schema to deployment.
        </p>
      </>
    )
  },
  {
    label: "What I care about",
    heading: "What I care about",
    renderBody: () => (
      <>
        <p>
          <strong>Clarity first</strong>
          <br />
          Every layout should explain itself quickly. I design with hierarchy, spacing, and motion so users can scan a
          page in seconds and know exactly where to go next.
        </p>
        <p>
          <strong>Authentic experiences</strong>
          <br />
          I care about building products that feel personal and intentional, not generic templates. My “Soft Neon
          Princess Futurism” aesthetic blends feminine, futuristic visuals with practical usability—animated, but
          never overwhelming.
        </p>
      </>
    )
  },
  {
    label: "How I work",
    heading: "How I work",
    renderBody: () => (
      <>
        <p>
          <strong>Intentional motion</strong>
          <br />
          Animation is there to guide attention, not distract from the message. I use typing effects, transitions, and
          video backgrounds to support the story the interface is telling.
        </p>
        <p>
          <strong>Methodical and collaborative</strong>
          <br />
          I approach projects like a partner: clear communication, version control, documentation, and a focus on
          maintainable code. I enjoy breaking down complex problems into small, shippable pieces and iterating with
          feedback.
        </p>
        <p>
          <strong>Full-stack mindset</strong>
          <br />
          From React components and responsive layouts to RESTful APIs, database design, and deployment, I think about
          how all the layers fit together. A beautiful front-end deserves a solid backend—and I build for both.
        </p>
      </>
    )
  }
];

const About = () => {
  const [activeAboutIndex, setActiveAboutIndex] = useState(0);
  const [swipeDirection, setSwipeDirection] = useState(0);

  const paginateAboutCards = () => {
    setSwipeDirection(1);
    setActiveAboutIndex((currentIndex) => (currentIndex + 1) % aboutCards.length);
  };

  const activeAboutCard = aboutCards[activeAboutIndex];

  return (
    <Section id="about" className="content-section">
      <div className="section-heading">
        <h2 className="about-title">About Me</h2>
      </div>

      <div className="about-grid">
        <motion.div
          className="about-photo-frame"
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <div className="about-photo-glow" aria-hidden="true" />
          <div className="about-photo-shell">
            <img
              className="about-photo-image"
              src="/thumbnail.jpg"
              alt="Portrait of Tashyra"
            />
          </div>
        </motion.div>

        <div className="about-copy">
          <div className="about-carousel">
            <div className="about-carousel-body">
              <div className="about-carousel-stage">
              <AnimatePresence mode="wait" custom={swipeDirection}>
                <motion.article
                  className="section-card about-card about-card--carousel"
                  key={activeAboutCard.heading}
                  custom={swipeDirection}
                  variants={{
                    enter: (direction) => ({
                      x: direction > 0 ? 120 : -120,
                      y: 16,
                      rotateX: -16,
                      rotateY: direction > 0 ? 18 : -18,
                      rotateZ: direction > 0 ? 4 : -4,
                      opacity: 0,
                      scale: 0.9,
                      filter: "blur(3px)"
                    }),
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
                    exit: (direction) => ({
                      x: direction > 0 ? -120 : 120,
                      y: -16,
                      rotateX: 12,
                      rotateY: direction > 0 ? -18 : 18,
                      rotateZ: direction > 0 ? -4 : 4,
                      opacity: 0,
                      scale: 0.9,
                      filter: "blur(3px)"
                    })
                  }}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.26, ease: [0.18, 1, 0.32, 1] }}
                >
                  <p className="card-label">{activeAboutCard.label}</p>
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
                transition={{ duration: 0.22, ease: [0.18, 1, 0.32, 1] }}
              >
                <p className="card-label">{aboutCards[(activeAboutIndex + 1) % aboutCards.length].label}</p>
                {aboutCards[(activeAboutIndex + 1) % aboutCards.length].renderBody()}
              </motion.article>
              </div>

              <button
                type="button"
                className="about-carousel-arrow"
                aria-label="Next about card"
                onClick={paginateAboutCards}
              >
                <span>→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default About;
