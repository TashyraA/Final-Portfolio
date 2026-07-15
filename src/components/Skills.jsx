import Section from "./Section";
import CodeAnimation from "./CodeAnimation";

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
      </div>

      <CodeAnimation entries={skills} />
    </Section>
  );
};

export default Skills;
