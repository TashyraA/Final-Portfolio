import Section from "./Section";
import { motion } from "framer-motion";

const skills = [
  {
    title: "HTML & CSS",
    text: "Semantic structure, responsive layouts, layered styling, and interface polish."
  },
  {
    title: "JavaScript",
    text: "Interactive UI behavior, state-driven components, and the logic that powers dynamic features."
  },
  {
    title: "React",
    text: "Component-based interfaces, reusable patterns, and clean front-end composition."
  },
  {
    title: "Framer Motion",
    text: "Subtle page transitions and motion that supports hierarchy and storytelling."
  },
  {
    title: "Node.js",
    text: "Server-side JavaScript for routes, APIs, and backend application logic."
  },
  {
    title: "MongoDB",
    text: "Flexible data handling for apps that need document storage and retrieval."
  },
  {
    title: "REST APIs",
    text: "Connecting the front end to services, endpoints, and real application data."
  },
  {
    title: "Express",
    text: "Fast server setup, routing, and middleware for backend workflows."
  },
  {
    title: "SQL",
    text: "Relational data thinking, queries, and structured data modeling."
  },
  {
    title: "Git & GitHub",
    text: "Version control, collaboration, branching, and project history management."
  },
  {
    title: "Deployment",
    text: "Shipping projects to live environments and keeping the build pipeline smooth."
  },
  {
    title: "Problem Solving",
    text: "Debugging, architecture decisions, and turning rough ideas into stable features."
  }
];

const Skills = () => {
  return (
    <Section id="skills" className="content-section">
      <div className="section-heading">
        <p className="section-kicker">Skills</p>
        <h2>Tools I use to build the full stack end to end.</h2>
        <p className="section-text">
          Frontend polish, backend logic, data handling, and the workflow that makes the whole website come together.
        </p>
      </div>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <motion.div
            className="skill-card"
            key={skill.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: index * 0.06 }}
            whileHover={{ y: -6, scale: 1.015 }}
          >
            <p className="card-label">{skill.title}</p>
            <p>{skill.text}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default Skills;
