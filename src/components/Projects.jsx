import { motion } from "framer-motion";
import Section from "./Section";

const terminalLines = [
  { prompt: "$", text: "npm start" },
  { prompt: ">", text: "GET /api/items" },
  { prompt: ">", text: "POST /api/items" }
];

const projects = [
  {
    title: "SNHU CS-465: Full-Stack Web Application",
    tag: "FULL-STACK DEVELOPMENT I",
    demoLabel: "GitHub Repo →",
    demoUrl: "https://github.com/TashyraA/SNHU-CS465/tree/main",
    text: "A structured full-stack build demonstrating component-based React architecture, RESTful API design, and clean separation of concerns. This project highlights my ability to connect front-end UI with backend logic, manage state predictably, and implement real-world CRUD functionality with professional engineering practices."
  },
  {
    title: "SNHU Arena Shooter — Unreal Engine Project",
    tag: "GAME DEVELOPMENT & SYSTEMS DESIGN",
    demoLabel: "GitHub Repo →",
    demoUrl: "https://github.com/TashyraA/ArenaShooter_Adams",
    text: "A fast-paced third-person arena shooter built in Unreal Engine, demonstrating player movement systems, camera control, projectile firing, collision detection, and blueprint-driven gameplay logic. This project highlights your ability to design interactive mechanics, structure game logic cleanly, and implement responsive player controls within a real-time environment."
  }
];

const renderProjectMedia = (project, index) => {
  if (index === 0) {
    return (
      <div className="project-media project-media--terminal" aria-hidden="true">
        <div className="project-terminal">
          <div className="project-terminal-header">
            <span className="project-terminal-title">Full-Stack Dev Terminal</span>
            <span className="project-terminal-status">running</span>
          </div>

          <div className="project-terminal-screen">
            {terminalLines.map((line, lineIndex) => (
              <div className="project-terminal-row" key={`${line.text}-${lineIndex}`}>
                <span className="project-terminal-prompt">{line.prompt}</span>
                <span className="project-terminal-line">
                  {line.text}
                  {lineIndex === 0 ? <span className="code-cursor" aria-hidden="true" /> : null}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (index === 1) {
    return (
      <div className="project-media project-media--game" aria-hidden="true">
        <div className="project-game">
          <div className="project-game-glow project-game-glow--one" />
          <div className="project-game-glow project-game-glow--two" />

          <div className="project-game-target">
            <span className="project-game-target-line project-game-target-line--h" />
            <span className="project-game-target-line project-game-target-line--v" />
            <span className="project-game-target-core" />
          </div>

          <div className="project-game-controller">
            <span className="project-game-trigger project-game-trigger--left" />
            <span className="project-game-trigger project-game-trigger--right" />

            <div className="project-game-body">
              <span className="project-game-stick project-game-stick--left" />
              <span className="project-game-stick project-game-stick--right" />

              <span className="project-game-pad project-game-pad--up" />
              <span className="project-game-pad project-game-pad--down" />
              <span className="project-game-pad project-game-pad--left" />
              <span className="project-game-pad project-game-pad--right" />

              <span className="project-game-button project-game-button--one">A</span>
              <span className="project-game-button project-game-button--two">B</span>
              <span className="project-game-button project-game-button--three">X</span>
              <span className="project-game-button project-game-button--four">Y</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="project-media project-media--empty" aria-hidden="true">
      <span>Add screenshot here</span>
    </div>
  );
};

const Projects = () => {
  return (
    <Section id="projects" className="content-section">
      <div className="section-heading">
        <p className="section-kicker">Projects</p>
        <h2>SNHU Capstone & Coursework Highlights</h2>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.article
            className="project-card"
            key={project.title}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.22 }}
            transition={{ duration: 0.55, delay: index * 0.08 }}
            whileHover={{ y: -8, scale: 1.01 }}
          >
            {renderProjectMedia(project, index)}

            <p className="card-label">{project.tag}</p>
            <h3 className="project-title">{project.title}</h3>
            <p className="project-desc">{project.text}</p>

            <div className="project-actions">
              <a
                className="btn secondary project-btn"
                href={project.demoUrl}
                target={project.demoUrl.startsWith("http") ? "_blank" : undefined}
                rel={project.demoUrl.startsWith("http") ? "noreferrer" : undefined}
              >
                {project.demoLabel}
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
};

export default Projects;
