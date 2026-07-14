import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Section from "./Section";

const titleText = "Hello, Welcome to my portfolio.";

const chatPrompts = [
  {
    label: "What do you build?",
    user: "What do you build?",
    reply:
      "I build interactive, animated websites and full-stack applications that blend creativity with functionality. My projects focus on smooth motion transitions, responsive layouts, and futuristic design elements."
  },
  {
    label: "What is your style?",
    user: "What is your style?",
    reply:
      "I call it “Soft Neon Princess Futurism” — a mix of glowing accents, elegant typography, and animated visuals that feel alive. It’s feminine, modern, and tech-forward."
  },
  {
    label: "What stack do you use?",
    user: "What stack do you use?",
    reply:
      "My main stack is MERN — MongoDB, Express, React, and Node.js. I also use Python for backend logic and Unreal Engine for game development projects."
  },
  {
    label: "Do you handle backend work?",
    user: "Do you handle backend work?",
    reply:
      "Absolutely. I design RESTful APIs, manage databases, and implement authentication systems. I enjoy making sure the backend runs as smoothly as the front-end looks."
  },
  {
    label: "Why work with you?",
    user: "Why work with you?",
    reply:
      "I’m methodical, collaborative, and authenticity-driven. I combine technical precision with creative flair to deliver experiences that feel personal and purposeful."
  },
  {
    label: "What’s your background?",
    user: "What’s your background?",
    reply:
      "I recently graduated from SNHU with a Bachelor’s in Computer Science. My capstone focused on full-stack development and software engineering best practices."
  },
  {
    label: "What are your goals?",
    user: "What are your goals?",
    reply:
      "I’m building a career in web development and aiming to join a creative tech team where I can grow, innovate, and eventually lead design-driven projects."
  },
  {
    label: "Can you integrate AI?",
    user: "Can you integrate AI?",
    reply:
      "Yes! I can integrate AI APIs for chatbots, image recognition, or automation workflows — like the one you’re chatting with right now."
  },
  {
    label: "What inspires your work?",
    user: "What inspires your work?",
    reply:
      "I’m inspired by futuristic design, gaming aesthetics, and the idea of technology as art. I love turning code into something visually expressive."
  },
  {
    label: "How do you approach UX design?",
    user: "How do you approach UX design?",
    reply:
      "I start with empathy — understanding how users think and move through a site. Then I design intuitive flows that feel effortless and visually engaging."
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
              href="/Tashyra%27s%20Resume.pdf"
              className="btn secondary"
              download="Tashyra's Resume.pdf"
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
