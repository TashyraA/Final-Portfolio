import { motion } from "framer-motion";

const Navbar = () => {
  return (
    <motion.nav
      className="navbar"
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <a className="logo" href="#home" aria-label="Go to top">
        Tashyra.IO
      </a>

      <div className="navbar-links" aria-label="Primary navigation">
        <a href="#about">About</a>
        <a href="#credentials">Education</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>
    </motion.nav>
  );
};

export default Navbar;
