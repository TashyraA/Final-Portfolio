import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Section from "./Section";

const titleText = "Hello, Welcome to my portfolio.";

const chatPrompts = [
  {
    label: "What kind of developer are you?",
    user: "What kind of developer are you?",
    reply:
      "I’m a results-driven junior web developer with a strong foundation in JavaScript, React, HTML, CSS, and API integration. I enjoy building responsive, user-friendly interfaces and full-stack applications that solve real problems."
  },
  {
    label: "What technologies do you work with?",
    user: "What technologies do you work with?",
    reply:
      "I work with React, JavaScript, Node.js, Express, Git/GitHub, REST APIs, SQL, and MongoDB. I also have experience with UI design, responsive layouts, and modern front-end development practices."
  },
  {
    label: "What projects have you built?",
    user: "What projects have you built?",
    reply:
      "I’ve built full-stack applications, responsive websites, interactive UI components, and map-based interfaces using React and MapLibre. I also create animated, aesthetic-forward portfolio designs and support real-world client projects."
  },
  {
    label: "What’s your strongest technical skill?",
    user: "What’s your strongest technical skill?",
    reply:
      "My strongest skill is front-end development with React — building clean, accessible, and responsive interfaces with modern JavaScript and component-based architecture."
  },
  {
    label: "What did you study at SNHU?",
    user: "What did you study at SNHU?",
    reply:
      "I earned my Bachelor’s degree in Computer Science from SNHU, completing coursework in Full-Stack Development I & II, Software Development Lifecycle, and the Computer Science Capstone."
  },
  {
    label: "What kind of role are you looking for?",
    user: "What kind of role are you looking for?",
    reply:
      "I’m open to front-end, full-stack, or junior software engineering roles where I can grow, contribute, and continue developing my skills in modern web development."
  },
  {
    label: "What makes you different from other junior developers?",
    user: "What makes you different from other junior developers?",
    reply:
      "I combine technical skill with real-world experience, including supporting patient-facing scheduling tools, multi-system workflows, CRM troubleshooting, and client-focused web projects. I’m detail-oriented, fast-learning, and committed to building polished digital experiences."
  },
  {
    label: "What tools do you use daily?",
    user: "What tools do you use daily?",
    reply:
      "I regularly use VS Code, Git/GitHub, React, Node.js, MapLibre, Figma, and Linux. I also work with cloud fundamentals, debugging tools, and modern development workflows."
  },
  {
    label: "What inspires your work?",
    user: "What inspires your work?",
    reply:
      "I’m inspired by clean UI design, modern web technologies, and the idea of making digital experiences feel intuitive and alive. I enjoy blending creativity with technical precision."
  }
];

const Home = () => {
  const shellRef = useRef(null);
  const [activePrompt, setActivePrompt] = useState(null);
  const [typedTitle, setTypedTitle] = useState("");
  const { scrollYProgress } = useScroll({
    target: shellRef,
    offset: ["start start", "end start"]
  });

  const copyY = useTransform(scrollYProgress, [0, 1], [0, -42]);

  useEffect(() => {
    let index = 0;

    const interval = window.setInterval(() => {
      index += 1;
      setTypedTitle(titleText.slice(0, index));

      if (index >= titleText.length) {
        window.clearInterval(interval);
      }
    }, 45);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <Section id="home" className="hero-section">
      <div ref={shellRef} className="hero-shell">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          style={{ y: copyY }}
        >
          <div className="hero-status" aria-label="Open for work">
            <span className="hero-status-dot" />
            <span>Open for work</span>
          </div>
          <h1 className="hero-title" aria-label={titleText}>
            <span className="hero-title-text">{typedTitle}</span>
            <span className="hero-title-cursor" aria-hidden="true" />
          </h1>

          <div className="hero-actions">
            <a href="#projects" className="btn primary">
              My Projects
            </a>
            <a
              href="/Tashyra%20Adams%20-%20Resume.pdf"
              className="btn secondary"
              download="Tashyra Adams - Resume.pdf"
              aria-label="Download Tashyra's resume PDF"
            >
              Download Resume
            </a>
          </div>
        </motion.div>

        <motion.aside
          className="hero-panel"
          initial={{ opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <div className="chat-shell">
            <div className="chat-header">
              <div className="chat-header-left">
                <div>
                  <p className="panel-label">AI Portfolio Chat</p>
                  <h2>Ask me about the work.</h2>
                </div>
              </div>
              <span className="chat-status">online</span>
            </div>

            <div className="chat-window">
              <div className="chat-bubble chat-bubble-ai chat-bubble-ai--intro">
                Hi, I&apos;m the portfolio assistant. Choose a question below to start the chat.
              </div>

              <AnimatePresence mode="wait">
                {activePrompt && (
                  <motion.div
                    key={activePrompt.user}
                    className="chat-thread"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28 }}
                  >
                    <div className="chat-bubble chat-bubble-user">{activePrompt.user}</div>
                    <div className="chat-bubble chat-bubble-ai">
                      {activePrompt.reply}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="chat-prompts">
              {chatPrompts.map((prompt) => (
                <button
                  key={prompt.label}
                  type="button"
                  className={`chat-pill ${activePrompt?.label === prompt.label ? "is-active" : ""}`}
                  aria-pressed={activePrompt?.label === prompt.label}
                  onClick={() => setActivePrompt(prompt)}
                >
                  {prompt.label}
                </button>
              ))}
            </div>
          </div>
        </motion.aside>
      </div>
    </Section>
  );
};

export default Home;
