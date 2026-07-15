import Section from "./Section";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <Section id="contact" className="content-section contact-section">
      <motion.div
        className="contact-card contact-card--glow"
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.6 }}
        whileHover={{ y: -4 }}
      >
        <div className="contact-copy">
          <p className="section-kicker">Contact</p>
          <h2>Lets Get Connected</h2>
          <p className="section-text">
            I&apos;m open to junior roles, freelance projects, and collaborations that need a sharp front-end finish.
          </p>

          <div className="contact-points">
            <div className="contact-point">
              <span className="contact-point-label">Response</span>
              <span>Usually within 1 to 2 business days</span>
            </div>
            <div className="contact-point">
              <span className="contact-point-label">Best for</span>
              <span>Clients, employers, and collaborative builds</span>
            </div>
          </div>

          <a className="btn primary contact-email-button" href="mailto:tashyra.adams@yahoo.com">
            Email Me
          </a>
        </div>
      </motion.div>

    </Section>
  );
};

export default Contact;
