
import Section from "./Section";
import CodeAnimation from "./CodeAnimation";

const skills = [
  // PROGRAMMING LANGUAGES

  {
    title: "JavaScript (ES6+)",
    text: "Modern application logic, asynchronous programming, interactive interfaces, and reusable functionality."
  },
  {
    title: "TypeScript",
    text: "Type-safe application development, interfaces, structured data models, and maintainable full-stack code."
  },
  {
    title: "Python",
    text: "Scripting, automation, algorithm development, and general-purpose problem-solving."
  },
  {
    title: "Java",
    text: "Object-oriented programming, application logic, data structures, and academic software development."
  },
  {
    title: "SQL",
    text: "Database queries, joins, filtering, aggregation, relational data modeling, and data manipulation."
  },
  {
    title: "Bash",
    text: "Command-line workflows, shell scripting, file management, and automation fundamentals."
  },

  // FRONT-END DEVELOPMENT

  {
    title: "React",
    text: "Component-based architecture, React hooks, state management, reusable interfaces, and production web applications."
  },
  {
    title: "HTML5",
    text: "Semantic document structure, accessible web content, forms, and modern web standards."
  },
  {
    title: "CSS3",
    text: "Responsive layouts, Flexbox, CSS Grid, animations, transitions, and custom visual design."
  },
  {
    title: "Tailwind CSS",
    text: "Utility-first styling, responsive interface development, and consistent design systems."
  },
  {
    title: "Framer Motion",
    text: "Interactive animations, page transitions, scroll-driven effects, and motion-based user experiences."
  },
  {
    title: "Vite",
    text: "Modern front-end tooling, development environments, build optimization, and production application builds."
  },
  {
    title: "Angular",
    text: "Academic experience with component-based architecture and full-stack application development."
  },
  {
    title: "Responsive Web Design",
    text: "Mobile-first layouts and adaptable interfaces across desktop, tablet, and mobile devices."
  },
  {
    title: "UI/UX Design",
    text: "User-centered design, visual hierarchy, intuitive navigation, accessibility, and consistent interface patterns."
  },
  {
    title: "Figma",
    text: "Interface concepts, visual planning, design exploration, and prototyping fundamentals."
  },
  {
    title: "MapLibre & Map APIs",
    text: "Interactive mapping interfaces, geospatial visualization, and map-based application integrations."
  },

  // BACKEND DEVELOPMENT

  {
    title: "Node.js",
    text: "Server-side JavaScript, backend application logic, asynchronous operations, and API development."
  },
  {
    title: "Express.js",
    text: "Backend routing, middleware, RESTful endpoints, and server-side application architecture."
  },
  {
    title: "REST API Development & Integration",
    text: "Designing endpoints, connecting client and server applications, handling requests, and integrating external services."
  },
  {
    title: "Serverless Functions",
    text: "Developing server-side endpoints for application workflows, payment processing, and database operations."
  },
  {
    title: "Authentication & Authorization",
    text: "Protected administrative workflows, session management, access controls, and server-side authorization."
  },
  {
    title: "Webhooks",
    text: "Event-driven integrations, payment verification, asynchronous notifications, and application workflow updates."
  },
  {
    title: "Full-Stack Development",
    text: "Building and connecting responsive interfaces, backend services, databases, and production infrastructure."
  },

  // DATABASES & DATA MANAGEMENT

  {
    title: "PostgreSQL",
    text: "Relational database integration, structured data storage, application queries, and business workflow management."
  },
  {
    title: "Neon",
    text: "Serverless PostgreSQL integration, cloud-hosted databases, and production application connectivity."
  },
  {
    title: "MySQL",
    text: "Relational database fundamentals, SQL queries, schema organization, and structured data management."
  },
  {
    title: "MongoDB",
    text: "Document-based data storage, flexible schemas, CRUD operations, and full-stack database integration."
  },
  {
    title: "Database Design",
    text: "Schema planning, relationships, normalization fundamentals, data integrity, and application data modeling."
  },
  {
    title: "CRUD Operations",
    text: "Creating, retrieving, updating, and deleting application records through backend services and databases."
  },

  // BUSINESS SYSTEMS & INTEGRATIONS

  {
    title: "Stripe Payment Integration",
    text: "Integrating hosted checkout, deposit and balance payments, payment verification, and webhook-driven payment workflows."
  },
  {
    title: "Resend Email Integration",
    text: "Transactional email delivery, automated notifications, appointment communications, and payment-related emails."
  },
  {
    title: "Appointment Booking Systems",
    text: "Custom scheduling workflows, availability management, appointment requests, approvals, and cancellations."
  },
  {
    title: "Administrative Dashboards",
    text: "Developing protected interfaces for managing appointments, services, schedules, and business operations."
  },
  {
    title: "Business Workflow Automation",
    text: "Connecting application events, database updates, notifications, and administrative processes to reduce manual work."
  },
  {
    title: "Search Engine Optimization (SEO)",
    text: "On-page SEO fundamentals, semantic content structure, metadata, and search-friendly website development."
  },

  // SOFTWARE ENGINEERING

  {
    title: "Object-Oriented Programming (OOP)",
    text: "Classes, objects, encapsulation, abstraction, and modular software organization."
  },
  {
    title: "Data Structures",
    text: "Arrays, lists, maps, stacks, queues, and selecting appropriate structures for application logic."
  },
  {
    title: "Algorithms",
    text: "Structured problem-solving, computational efficiency, logical reasoning, and algorithm implementation."
  },
  {
    title: "Software Development Lifecycle (SDLC)",
    text: "Requirements gathering, planning, development, testing, deployment, and ongoing application maintenance."
  },
  {
    title: "Agile & Scrum",
    text: "Iterative development, task prioritization, incremental delivery, collaboration, and continuous improvement."
  },
  {
    title: "Software Testing & Debugging",
    text: "Identifying defects, troubleshooting application behavior, validating functionality, and regression testing."
  },
  {
    title: "Unit Testing Fundamentals",
    text: "Testing individual software components, validating expected behavior, and identifying implementation defects."
  },
  {
    title: "Application Security Practices",
    text: "Input validation, protected credentials, secure payment workflows, access controls, and sensitive data handling."
  },
  {
    title: "Technical Documentation",
    text: "Documenting application functionality, implementation decisions, development workflows, and troubleshooting procedures."
  },

  // DEVELOPMENT TOOLS & DEPLOYMENT

  {
    title: "Git & GitHub",
    text: "Version control, branching, commit management, repository organization, and collaborative development workflows."
  },
  {
    title: "Vercel",
    text: "Production website deployment, serverless functions, environment configuration, and Git-based deployments."
  },
  {
    title: "Environment Configuration",
    text: "Managing environment variables, separating development and production settings, and protecting application credentials."
  },
  {
    title: "Domain & DNS Configuration",
    text: "Connecting custom domains, configuring DNS records, and supporting website and email service verification."
  },
  {
    title: "GitHub Pages",
    text: "Static website hosting, repository-based deployment, and publishing web projects."
  },
  {
    title: "Visual Studio Code",
    text: "Development, debugging, extensions, integrated terminal workflows, and source code management."
  },
  {
    title: "Browser Developer Tools",
    text: "Inspecting interfaces, debugging JavaScript, monitoring network requests, and troubleshooting responsive layouts."
  },
  {
    title: "AWS Cloud Fundamentals",
    text: "Foundational knowledge of cloud computing, infrastructure, hosting, and deployment concepts."
  },
  {
    title: "Docker Fundamentals",
    text: "Introductory knowledge of containers, isolated application environments, and reproducible development setups."
  },
  {
    title: "CI/CD Fundamentals",
    text: "Continuous integration, automated builds, deployment pipelines, and reliable software release concepts."
  },
  {
    title: "Linux & Command-Line Tools",
    text: "Shell navigation, file management, permissions, development commands, and operating system fundamentals."
  },
  {
    title: "Computer Networks",
    text: "Client-server communication, HTTP requests, DNS, network fundamentals, and application connectivity."
  },
  {
    title: "Operating Systems",
    text: "Processes, memory, file systems, permissions, and foundational systems concepts."
  },

  // GAME DEVELOPMENT

  {
    title: "Unreal Engine",
    text: "Academic game development, interactive environments, player mechanics, and real-time application logic."
  },
  {
    title: "Blueprint Visual Scripting",
    text: "Gameplay logic, event-driven mechanics, collision detection, and interactive system development."
  },

  // TECHNICAL SUPPORT & BUSINESS OPERATIONS

  {
    title: "Technical Troubleshooting",
    text: "Investigating software issues, identifying potential causes, resolving application problems, and supporting end users."
  },
  {
    title: "Application Support",
    text: "Supporting business software, troubleshooting user-facing functionality, and navigating multi-system environments."
  },
  {
    title: "CRM & Case Management Systems",
    text: "Managing client records, tracking case activity, coordinating workflows, and maintaining accurate information."
  },
  {
    title: "Healthcare Scheduling Systems",
    text: "Patient-facing scheduling tools, appointment coordination, workflow troubleshooting, and operational support."
  },
  {
    title: "Requirements Gathering",
    text: "Understanding client needs, identifying functional requirements, and translating business goals into technical solutions."
  },
  {
    title: "Business Process Analysis",
    text: "Understanding operational workflows, identifying inefficiencies, and exploring technology-driven improvements."
  },
  {
    title: "Fraud Investigation & Analytical Thinking",
    text: "Reviewing information, identifying inconsistencies, investigating complex issues, and applying structured decision-making."
  },
  {
    title: "Client Communication",
    text: "Explaining technical concepts in plain language, gathering feedback, managing expectations, and supporting client needs."
  },
  {
    title: "Project Management & Organization",
    text: "Prioritizing tasks, coordinating deliverables, tracking progress, and managing projects from concept through deployment."
  }
];

const Skills = () => {
  return (
    <Section id="skills" className="content-section">
      <div className="section-heading">
        <p className="section-kicker">
          Technical & Professional Skills
        </p>

        <h2>
          Where technology, creativity, and problem-solving meet.
        </h2>

        <p
          style={{
            maxWidth: "760px",
            lineHeight: 1.7
          }}
        >
          My skill set combines full-stack software development,
          application support, creative design, business operations,
          and real-world technology integrations. I bring together
          academic knowledge, professional experience, and hands-on
          development to create practical digital solutions.
        </p>
      </div>

      <CodeAnimation entries={skills} />
    </Section>
  );
};

export default Skills;
