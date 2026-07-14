import { useState, useEffect } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Credentials from "./components/Credentials";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

const bannerWords = [
  "Open for Work",
  "Contact Me",
  "Let’s Connect",
  "Full Stack Developer",
  "React",
  "Node.js"
];

const App = () => {
  const [loaded, setLoaded] = useState(false);
  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.2
  });
  const horizonY = useTransform(scrollYProgress, [0, 0.32, 0.65, 1], [240, 120, 10, -40]);
  const horizonScale = useTransform(scrollYProgress, [0, 0.32, 0.65, 1], [0.7, 0.88, 1, 1.08]);
  const horizonOpacity = useTransform(scrollYProgress, [0, 0.12, 0.35, 0.75], [0.1, 0.25, 0.72, 1]);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 900);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="app">
      {loaded && <motion.div className="scroll-progress" style={{ scaleX: progressScale }} />}
      {!loaded && <Loader />}
      {loaded && (
        <>
          <div className="page-backdrop" aria-hidden="true">
            <motion.div
              className="page-horizon"
              style={{ y: horizonY, scale: horizonScale, opacity: horizonOpacity }}
            />
            <span className="page-orb page-orb-one" />
            <span className="page-orb page-orb-two" />
            <span className="page-grid" />
          </div>
          <Navbar />
          <aside className="social-rail" aria-label="Social links">
            <motion.a
              className="social-rail-link"
              href="https://github.com/TashyraA"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <FaGithub />
            </motion.a>
            <motion.a
              className="social-rail-link"
              href="https://www.linkedin.com/in/tashyra-adams-622000163/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.28 }}
            >
              <FaLinkedinIn />
            </motion.a>
          </aside>
          <main className="page-sections">
            <Home />
            <div className="word-banner" aria-hidden="true">
              <motion.div
                className="word-banner-track"
                animate={{ x: [0, "-50%"] }}
                transition={{ duration: 24, ease: "linear", repeat: Infinity }}
              >
                {[...bannerWords, ...bannerWords].map((word, index) => (
                  <span className="word-banner-item" key={`${word}-${index}`}>
                    {word}
                  </span>
                ))}
              </motion.div>
            </div>
            <About />
            <Credentials />
            <Skills />
            <Projects />
            <Contact />
          </main>
        </>
      )}
    </div>
  );
};

export default App;
