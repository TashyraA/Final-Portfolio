
import { motion, useReducedMotion } from "framer-motion";
import Section from "./Section";

const terminalLines = [
  { prompt: "$", text: "npm start" },
  { prompt: ">", text: "GET /api/items" },
  { prompt: ">", text: "POST /api/items" }
];

const projects = [
  {
    id: "inlovenailz",
    title: "InLoveNailz",
    subtitle: "Full-Stack Business & Booking Platform",
    tag: "PROFESSIONAL CLIENT PROJECT",
    status: "Live in Production",
    media: "website",
    image: "/WebShowcase.png",
    imageAlt:
      "InLoveNailz website design and development showcase featuring online booking, secure payments, email notifications, a custom admin dashboard, and responsive design",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "PostgreSQL",
      "Neon",
      "Stripe",
      "Resend",
      "Vercel",
      "REST APIs"
    ],
    text: "A custom full-stack website and business management platform developed for a licensed nail technician. The application streamlines appointment scheduling, customer communications, payment processing, and everyday business operations through a responsive customer-facing website and a dedicated administrative dashboard.",
    features: [
      "Custom appointment booking and scheduling",
      "Administrative management dashboard",
      "Appointment approval and cancellation workflows",
      "Secure deposit and balance payments",
      "Automated email notifications",
      "Database integration and payment webhooks"
    ],
    links: [
      {
        label: "View Live Website →",
        url: "https://www.inlovenailz.com/"
      },
      {
        label: "View Full Showcase ↗",
        url: "/WebShowcase.png"
      }
    ],
    note: "Production source code is private to protect client information and proprietary business functionality."
  },
  {
    id: "routine-app",
    title: "Routine & Responsibility App",
    subtitle: "Daily Organization for Children & Teens",
    tag: "INDEPENDENT SOFTWARE PROJECT",
    status: "In Development",
    media: "routine",
    technologies: [],
    text: "An application designed to help children and teenagers develop independence, establish healthy routines, and manage everyday responsibilities. The project focuses on creating an engaging, age-appropriate experience that supports organization, accountability, and positive daily habits.",
    features: [
      "Daily routines and reminders",
      "Chore and responsibility management",
      "Pet care organization",
      "Academic responsibilities",
      "Age-appropriate user experience"
    ],
    links: [],
    note: "Currently in development. Features and technical details will be updated as the project progresses."
  },
  {
    id: "snhu-fullstack",
    title: "SNHU CS-465",
    subtitle: "Full-Stack Web Application",
    tag: "ACADEMIC SOFTWARE PROJECT",
    status: "Completed",
    media: "terminal",
    technologies: [
      "JavaScript",
      "Angular",
      "Node.js",
      "Express",
      "MongoDB",
      "REST APIs"
    ],
    text: "A structured full-stack web application developed during my Computer Science program at Southern New Hampshire University. The project demonstrates component-based application architecture, RESTful API development, database integration, and separation of front-end and backend responsibilities.",
    features: [
      "Full-stack application architecture",
      "RESTful API development",
      "Database integration",
      "CRUD functionality",
      "Separation of concerns"
    ],
    links: [
      {
        label: "View GitHub Repository →",
        url: "https://github.com/TashyraA/SNHU-CS465/tree/main"
      }
    ]
  },
  {
    id: "arena-shooter",
    title: "Arena Shooter",
    subtitle: "Unreal Engine Game Development Project",
    tag: "GAME DEVELOPMENT & SYSTEMS DESIGN",
    status: "Completed",
    media: "game",
    technologies: [
      "Unreal Engine",
      "Blueprints",
      "Game Logic",
      "Systems Design"
    ],
    text: "A third-person arena shooter developed in Unreal Engine, demonstrating interactive gameplay mechanics, responsive player controls, and real-time systems design. The project highlights my ability to apply programming logic and problem-solving skills beyond traditional web development.",
    features: [
      "Player movement systems",
      "Camera control",
      "Projectile firing mechanics",
      "Collision detection",
      "Blueprint-driven gameplay logic"
    ],
    links: [
      {
        label: "View GitHub Repository →",
        url: "https://github.com/TashyraA/ArenaShooter_Adams"
      }
    ]
  }
];

const ProjectMedia = ({ project }) => {
  if (project.media === "website") {
    return (
      <div
        className="project-media project-media--website"
        style={{
          position: "relative",
          overflow: "hidden",
          background: "#21182d",
          height: "auto",
          aspectRatio: "3 / 4",
          padding: 0
        }}
      >
        <a
          href={project.image}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${project.title} full-size showcase in a new tab`}
          title="Click to view full showcase"
          style={{
            display: "block",
            position: "relative",
            width: "100%",
            height: "100%",
            cursor: "zoom-in"
          }}
        >
          <img
            src={project.image}
            alt={project.imageAlt}
            loading="lazy"
            decoding="async"
            style={{
              display: "block",
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center 46%"
            }}
          />
        </a>
      </div>
    );
  }

  if (project.media === "routine") {
    return (
      <div
        className="project-media project-media--routine"
        aria-hidden="true"
        style={{
          display: "grid",
          placeItems: "center",
          padding: "20px",
          background:
            "linear-gradient(135deg, #20172e, #172d40)"
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "250px",
            padding: "16px",
            borderRadius: "16px",
            border: "1px solid rgba(242, 181, 255, 0.25)",
            background: "rgba(255, 255, 255, 0.05)"
          }}
        >
          <p
            style={{
              color: "#f2b5ff",
              fontSize: "0.72rem",
              letterSpacing: "0.12em",
              margin: "0 0 12px"
            }}
          >
            MY DAILY ROUTINE
          </p>

          {[
            { task: "Morning routine", complete: true },
            { task: "Feed my pet", complete: true },
            { task: "Finish homework", complete: false },
            { task: "Evening routine", complete: false }
          ].map((item) => (
            <div
              key={item.task}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                marginBottom: "8px",
                fontSize: "0.8rem",
                color: "#f4eafa"
              }}
            >
              <span
                style={{
                  color: item.complete
                    ? "#9ef0c8"
                    : "#8ad7ff"
                }}
              >
                {item.complete ? "✓" : "○"}
              </span>

              <span>{item.task}</span>
            </div>
          ))}

          <p
            style={{
              color: "#8ad7ff",
              fontSize: "0.65rem",
              margin: "12px 0 0"
            }}
          >
            CONCEPT PREVIEW · IN DEVELOPMENT
          </p>
        </div>
      </div>
    );
  }

  if (project.media === "terminal") {
    return (
      <div
        className="project-media project-media--terminal"
        aria-hidden="true"
      >
        <div className="project-terminal">
          <div className="project-terminal-header">
            <span className="project-terminal-title">
              Full-Stack Dev Terminal
            </span>

            <span className="project-terminal-status">
              running
            </span>
          </div>

          <div className="project-terminal-screen">
            {terminalLines.map((line, lineIndex) => (
              <div
                className="project-terminal-row"
                key={`${line.text}-${lineIndex}`}
              >
                <span className="project-terminal-prompt">
                  {line.prompt}
                </span>

                <span className="project-terminal-line">
                  {line.text}

                  {lineIndex === 0 && (
                    <span
                      className="code-cursor"
                      aria-hidden="true"
                    />
                  )}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (project.media === "game") {
    return (
      <div
        className="project-media project-media--game"
        aria-hidden="true"
      >
        <img
          className="project-controller-image"
          src="/controller.jpg"
          alt=""
          loading="lazy"
          decoding="async"
        />
      </div>
    );
  }

  return null;
};

const ProjectStatus = ({ status }) => {
  const statusColors = {
    "Live in Production": "#9ef0c8",
    "In Development": "#8ad7ff",
    Completed: "#f2b5ff"
  };

  const color = statusColors[status] || "#ffffff";

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "7px",
        color,
        fontSize: "0.72rem",
        fontWeight: 600,
        marginBottom: "12px"
      }}
    >
      <span
        aria-hidden="true"
        style={{
          width: "7px",
          height: "7px",
          borderRadius: "50%",
          background: color,
          boxShadow: `0 0 8px ${color}`
        }}
      />

      {status}
    </span>
  );
};

const Projects = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section id="projects" className="content-section">
      <div className="section-heading">
        <p className="section-kicker">
          Portfolio
        </p>

        <h2>Featured Projects</h2>

        <p
          style={{
            maxWidth: "700px",
            lineHeight: 1.7
          }}
        >
          A collection of professional client work,
          independent applications, and academic projects
          showcasing my experience in full-stack development,
          software engineering, creative design, and
          real-world problem-solving.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.article
            className={`project-card project-card--${project.id}`}
            key={project.id}
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 28 }
            }
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true,
              amount: 0.15
            }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.55,
              delay: prefersReducedMotion
                ? 0
                : index * 0.08
            }}
            whileHover={
              prefersReducedMotion
                ? undefined
                : { y: -8, scale: 1.01 }
            }
          >
            <ProjectMedia project={project} />

            <p className="card-label">
              {project.tag}
            </p>

            <ProjectStatus status={project.status} />

            <h3 className="project-title">
              {project.title}
            </h3>

            <p
              style={{
                color: "#8ad7ff",
                fontSize: "0.85rem",
                fontWeight: 500,
                marginBottom: "12px"
              }}
            >
              {project.subtitle}
            </p>

            <p className="project-desc">
              {project.text}
            </p>

            {project.features?.length > 0 && (
              <div
                className="project-features"
                style={{ margin: "18px 0" }}
              >
                <p
                  className="card-label"
                  style={{ marginBottom: "10px" }}
                >
                  KEY FEATURES
                </p>

                <ul
                  style={{
                    paddingLeft: "18px",
                    margin: 0,
                    lineHeight: 1.8,
                    fontSize: "0.85rem"
                  }}
                >
                  {project.features.map((feature) => (
                    <li key={feature}>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {project.technologies?.length > 0 && (
              <div
                className="project-technologies"
                style={{ margin: "18px 0" }}
              >
                <p
                  className="card-label"
                  style={{ marginBottom: "10px" }}
                >
                  TECHNOLOGIES
                </p>

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "7px"
                  }}
                >
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      style={{
                        padding: "5px 10px",
                        borderRadius: "20px",
                        border:
                          "1px solid rgba(242, 181, 255, 0.22)",
                        background:
                          "rgba(242, 181, 255, 0.06)",
                        color: "#f2b5ff",
                        fontSize: "0.72rem"
                      }}
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {project.links?.length > 0 && (
              <div
                className="project-actions"
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "10px"
                }}
              >
                {project.links.map((link) => (
                  <a
                    key={link.url}
                    className="btn secondary project-btn"
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            )}

            {project.note && (
              <p
                style={{
                  marginTop: "14px",
                  fontSize: "0.75rem",
                  lineHeight: 1.6,
                  opacity: 0.7,
                  fontStyle: "italic"
                }}
              >
                {project.note}
              </p>
            )}
          </motion.article>
        ))}
      </div>
    </Section>
  );
};

export default Projects;
