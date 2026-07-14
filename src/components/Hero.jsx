import { useEffect, useRef } from "react";
import Typed from "typed.js";
import { motion } from "framer-motion";

const Hero = () => {
  const el = useRef(null);

  useEffect(() => {
    const typed = new Typed(el.current, {
      strings: [
        "Web Developer.",
        "Full‑Stack Problem Solver.",
        "AI‑Inspired Interface Designer."
      ],
      typeSpeed: 60,
      backSpeed: 40,
      backDelay: 1200,
      loop: true
    });

    return () => typed.destroy();
  }, []);

  return (
    <div className="hero">
      <motion.div
        className="hero-text"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <p className="hero-intro">Hello, I’m Tas</p>
        <h1 className="hero-title">
          <span ref={el} />
        </h1>
        <p className="hero-sub">
          I build modern, responsive experiences that feel like intelligent systems—clean UI, solid code, and real client results.
        </p>
        <motion.a
          href="#projects"
          className="btn primary"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
        >
          See My Work
        </motion.a>
      </motion.div>
    </div>
  );
};

export default Hero;
