import Section from "./Section";
import CodeAnimation from "./CodeAnimation";

const skills = [
  {
    title: "JavaScript",
    text: "Dynamic UI behavior, application logic, and interactive front-end functionality."
  },
  {
    title: "Python",
    text: "General-purpose scripting, automation, and problem solving."
  },
  {
    title: "SQL",
    text: "Querying, filtering, joining, and working with structured data."
  },
  {
    title: "Bash",
    text: "Command-line workflows, scripting, and automation tasks."
  },
  {
    title: "HTML5",
    text: "Semantic page structure and accessible web content."
  },
  {
    title: "CSS3",
    text: "Responsive styling, layout, and visual presentation."
  },
  {
    title: "React (fundamentals + components + hooks)",
    text: "Component-based interfaces, reusable UI patterns, and stateful front-end development."
  },
  {
    title: "Node.js",
    text: "Server-side JavaScript runtime for APIs and application logic."
  },
  {
    title: "Express.js",
    text: "Lightweight server setup, routing, and middleware for backend services."
  },
  {
    title: "REST API integration",
    text: "Connecting front-end applications to external services and endpoints."
  },
  {
    title: "Responsive Web Design",
    text: "Layouts that adapt cleanly across desktop, tablet, and mobile screens."
  },
  {
    title: "Front-End Development",
    text: "Building polished, accessible, and interactive user interfaces."
  },
  {
    title: "Full-Stack Development",
    text: "Working across the client, server, and data layers of an application."
  },
  {
    title: "UI/UX fundamentals",
    text: "Design awareness, usability, and user-centered interface decisions."
  },
  {
    title: "Version Control (Git & GitHub)",
    text: "Branching, collaboration, change tracking, and repository management."
  },
  {
    title: "MySQL",
    text: "Relational database usage, schema thinking, and SQL-driven data work."
  },
  {
    title: "MongoDB",
    text: "Document database fundamentals for flexible data storage and retrieval."
  },
  {
    title: "SQL fundamentals",
    text: "Core query concepts, joins, filtering, aggregation, and data modeling basics."
  },
  {
    title: "Database design basics",
    text: "Tables, relationships, normalization, and structured schema planning."
  },
  {
    title: "Object-Oriented Programming (OOP)",
    text: "Classes, objects, encapsulation, and modular code organization."
  },
  {
    title: "Data Structures",
    text: "Arrays, lists, maps, stacks, queues, and other core structures."
  },
  {
    title: "Algorithms",
    text: "Problem-solving methods, efficiency thinking, and step-by-step logic."
  },
  {
    title: "Operating Systems",
    text: "Processes, memory, files, and core systems concepts."
  },
  {
    title: "Computer Networks",
    text: "Network fundamentals, request flow, and client-server communication."
  },
  {
    title: "Software Development Lifecycle (SDLC)",
    text: "Planning, building, testing, deploying, and maintaining software."
  },
  {
    title: "Agile/Scrum",
    text: "Iterative delivery, teamwork, backlog awareness, and sprint workflows."
  },
  {
    title: "AWS Cloud Fundamentals",
    text: "Introductory cloud concepts and deployment awareness."
  },
  {
    title: "Linux Administration",
    text: "File management, shell use, permissions, and system basics."
  },
  {
    title: "Docker (beginner)",
    text: "Container basics, reproducible environments, and local app packaging."
  },
  {
    title: "CI/CD basics",
    text: "Continuous integration and delivery concepts for reliable releases."
  },
  {
    title: "GitHub Pages",
    text: "Deploying static sites quickly and reliably from GitHub repositories."
  },
  {
    title: "VS Code",
    text: "Primary development environment for editing, debugging, and workflow efficiency."
  },
  {
    title: "MapLibre / Map APIs",
    text: "Interactive maps, geospatial UI, and map-based integrations."
  },
  {
    title: "CRM & case-management systems",
    text: "Working with client records, tracking workflows, and managing case data."
  },
  {
    title: "Scheduling tools (patient-facing workflows)",
    text: "Appointment coordination, workflow support, and user-facing scheduling processes."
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
