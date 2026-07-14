import { motion } from "framer-motion";

const Section = ({ children, id, className = "" }) => {
  return (
    <motion.section
      id={id}
      className={["full-section", className].filter(Boolean).join(" ")}
      initial={{ opacity: 0, y: 36, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.section>
  );
};

export default Section;
