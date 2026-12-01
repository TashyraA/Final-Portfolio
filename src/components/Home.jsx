
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { FaArrowRight } from "react-icons/fa6";
import Section from "./Section";

const titleText = "Hello, welcome to my portfolio.";

const chatPrompts = [
  {
    label: "Tell me about yourself.",
    user: "Tell me about yourself.",
    reply:
      "I'm Tashyra, a Computer Science graduate and full-stack web developer with a professional background in technical support, healthcare operations, and business workflows. I enjoy combining creativity, technology, and problem-solving to build practical digital solutions that are both visually engaging and functional."
  },
  {
    label: "What kind of developer are you?",
    user: "What kind of developer are you?",
    reply:
      "I'm a full-stack web developer with a strong interest in software development, application support, and technology-driven business solutions. I build responsive interfaces, integrate backend services, work with databases, and develop applications that address real-world needs."
  },
  {
    label: "What technologies do you work with?",
    user: "What technologies do you work with?",
    reply:
      "My technical toolkit includes React, JavaScript, TypeScript, HTML, CSS, Node.js, Express, Python, REST APIs, SQL, PostgreSQL, MongoDB, Git, and GitHub. I've also integrated services such as Stripe, Neon, Resend, and Vercel into real-world applications."
  },
  {
    label: "What projects have you built?",
    user: "What projects have you built?",
    reply:
      "My projects include InLoveNailz, a live full-stack appointment booking and business management platform, academic full-stack applications, interactive web interfaces, and game development projects. I'm also developing an application designed to help children and teenagers manage routines and responsibilities."
  },
  {
    label: "Tell me about InLoveNailz.",
    user: "Tell me about InLoveNailz.",
    reply:
      "InLoveNailz is a production website and custom business management platform I developed for a nail salon client. It includes appointment scheduling, an administrative dashboard, appointment approvals, secure deposit and balance payments through Stripe, automated email notifications, and PostgreSQL database integration. You can explore the live website through my featured projects."
  },
  {
    label: "What are you currently building?",
    user: "What are you currently building?",
    reply:
      "I'm currently developing an application designed to help children and teenagers build independence and healthy daily habits. The project focuses on routines, reminders, chores, pet care, academic responsibilities, and everyday organization. My goal is to create an engaging and practical tool for families."
  },
  {
    label: "What are your strongest skills?",
    user: "What are your strongest skills?",
    reply:
      "My strongest skills include React development, responsive interface design, technical troubleshooting, API integration, and analytical problem-solving. I enjoy understanding how different systems work together and translating complex requirements into intuitive, reliable digital experiences."
  },
  {
    label: "What professional experience do you have?",
    user: "What professional experience do you have?",
    reply:
      "My professional background includes healthcare coordination, technical support, fraud operations, and customer-focused problem-solving. I've supported scheduling systems, investigated technical issues, coordinated complex workflows, and worked across multiple business applications. These experiences help me approach software development with both technical and business perspectives."
  },
  {
    label: "How do you approach technical challenges?",
    user: "How do you approach technical challenges?",
    reply:
      "I begin by understanding the problem, identifying requirements, and breaking the challenge into manageable steps. I investigate potential solutions, test my implementation, and refine the results. I value maintainable code, clear documentation, thoughtful debugging, and continuous improvement."
  },
  {
    label: "How do you approach application security?",
    user: "How do you approach application security?",
    reply:
      "I consider security throughout development, especially when working with customer information, authentication, databases, and payments. My approach includes protecting environment variables, validating inputs, using server-side authorization, implementing secure payment workflows, and avoiding unnecessary exposure of sensitive information."
  },
  {
    label: "What did you study at SNHU?",
    user: "What did you study at SNHU?",
    reply:
      "I earned my Bachelor of Science in Computer Science from Southern New Hampshire University in July 2026, graduating with a 3.6 GPA. My studies included full-stack development, software engineering, databases, algorithms, software development lifecycles, and computer science capstone projects. I've also completed five Harvard CS50 courses."
  },
  {
    label: "What kind of role are you looking for?",
    user: "What kind of role are you looking for?",
    reply:
      "I'm seeking remote technology opportunities in software development, web development, application support, software implementation, and business or systems analysis. I'm interested in roles where I can apply my technical knowledge, contribute to meaningful projects, and continue growing professionally."
  },
  {
    label: "What makes you different?",
    user: "What makes you different?",
    reply:
      "I bring together computer science education, hands-on development experience, technical support, and real-world business operations. I understand that successful technology is about more than writing code. It's about understanding users, solving problems, improving workflows, and delivering solutions that serve a meaningful purpose."
  },
  {
    label: "Do you offer freelance services?",
    user: "Do you offer freelance services?",
    reply:
      "Yes! I offer custom website development, responsive web design, website redesigns, business websites, booking systems, payment integrations, and website maintenance. I work with clients to understand their goals and recommend solutions that fit their business needs and budget."
  },
  {
    label: "Can you help businesses get online?",
    user: "Can you help businesses get online?",
    reply:
      "Absolutely. I help businesses establish a professional online presence through custom websites, mobile-friendly designs, contact forms, service pages, booking functionality, and search engine optimization services. My goal is to create websites that look professional and help businesses connect with their customers."
  },
  {
    label: "What development tools do you use?",
    user: "What development tools do you use?",
    reply:
      "I work with Visual Studio Code, Git, GitHub, browser developer tools, Vercel, Neon, Stripe, and modern JavaScript development environments. I also have experience with Linux, Figma, MapLibre, and cloud computing fundamentals."
  },
  {
    label: "What inspires your work?",
    user: "What inspires your work?",
    reply:
      "I'm inspired by the intersection of creativity and technology. I enjoy building digital experiences that feel intuitive, purposeful, and visually engaging. Whether I'm developing an application or designing a business website, I want the finished product to solve a real problem and provide a positive user experience."
  },
  {
    label: "How can I work with you?",
    user: "How can I work with you?",
    reply:
      "I'm open to remote employment opportunities, freelance projects, and professional collaborations. You can reach me through the contact section of this portfolio, connect with me on LinkedIn, or explore my work on GitHub. I'd love to hear about your opportunity or project."
  }
];

const Home = () => {
  const shellRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const [activePrompt, setActivePrompt] = useState(null);
  const [typedTitle, setTypedTitle] = useState("");

  const { scrollYProgress } = useScroll({
    target: shellRef,
    offset: ["start start", "end start"]
  });

  const copyY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, prefersReducedMotion ? 0 : -42]
  );

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    let index = 0;

    const interval = window.setInterval(() => {
      index += 1;
      setTypedTitle(titleText.slice(0, index));

      if (index >= titleText.length) {
        window.clearInterval(interval);
      }
    }, 45);

    return () => window.clearInterval(interval);
  }, [prefersReducedMotion]);

  return (
    <Section id="home" className="hero-section">
      <div ref={shellRef} className="hero-shell">
        <motion.div
          className="hero-copy"
          initial={
            prefersReducedMotion
              ? false
              : { opacity: 0, y: 20 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.7
          }}
          style={{ y: copyY }}
        >
          <div
            className="hero-status"
            aria-label="Open to opportunities"
          >
            <span className="hero-status-dot" />
            <span>Open to opportunities</span>
          </div>

          <h1 className="hero-title" aria-label={titleText}>
            <span
              className="hero-title-text"
              aria-hidden="true"
            >
              {prefersReducedMotion ? titleText : typedTitle}
            </span>

            {!prefersReducedMotion && (
              <span
                className="hero-title-cursor"
                aria-hidden="true"
              />
            )}
          </h1>

          <p className="hero-text">
            I'm Tashyra, a Computer Science graduate and
            full-stack web developer combining technical
            expertise, creative design, and real-world business
            experience to build meaningful digital solutions.
          </p>

          {/* HERO ACTION BUTTONS */}

          <div className="hero-actions">
            <a href="#projects" className="btn primary">
              Explore My Work
            </a>

            <a
              href="#contact"
              className="btn secondary"
              style={{ gap: "0.75rem" }}
            >
              Let's Connect

              <FaArrowRight
                aria-hidden="true"
                style={{
                  fontSize: "0.85rem",
                  color: "var(--accent)"
                }}
              />
            </a>
          </div>
        </motion.div>

        <motion.aside
          className="hero-panel"
          aria-label="Interactive portfolio assistant"
          initial={
            prefersReducedMotion
              ? false
              : { opacity: 0, x: 18 }
          }
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.7,
            delay: prefersReducedMotion ? 0 : 0.1
          }}
        >
          <div className="chat-shell">
            <div className="chat-header">
              <div className="chat-header-left">
                <div>
                  <p className="panel-label">
                    Interactive Portfolio Assistant
                  </p>

                  <h2>Get to know me.</h2>
                </div>
              </div>

              <span className="chat-status">
                Ready
              </span>
            </div>

            <div
              className="chat-window"
              aria-live="polite"
              aria-atomic="false"
            >
              <div className="chat-bubble chat-bubble-ai chat-bubble-ai--intro">
                Welcome! Curious about my background,
                technical skills, projects, or freelance
                services? Select a question below to learn
                more about my work.
              </div>

              <AnimatePresence mode="wait">
                {activePrompt && (
                  <motion.div
                    key={activePrompt.user}
                    className="chat-thread"
                    initial={
                      prefersReducedMotion
                        ? false
                        : { opacity: 0, y: 16 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: -10 }
                    }
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.28
                    }}
                  >
                    <div className="chat-bubble chat-bubble-user">
                      {activePrompt.user}
                    </div>

                    <div className="chat-bubble chat-bubble-ai">
                      {activePrompt.reply}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div
              className="chat-prompts"
              role="group"
              aria-label="Portfolio questions"
              style={{
                maxHeight: "210px",
                overflowY: "auto",
                paddingRight: "6px",
                scrollbarWidth: "thin"
              }}
            >
              {chatPrompts.map((prompt) => (
                <button
                  key={prompt.label}
                  type="button"
                  className={`chat-pill ${
                    activePrompt?.label === prompt.label
                      ? "is-active"
                      : ""
                  }`}
                  aria-pressed={
                    activePrompt?.label === prompt.label
                  }
                  onClick={() => setActivePrompt(prompt)}
                >
                  {prompt.label}
                </button>
              ))}
            </div>

            <div className="chat-footer">
              <div className="chat-footer-row">
                <span className="panel-label">
                  {chatPrompts.length} questions to explore
                </span>

                {activePrompt && (
                  <button
                    type="button"
                    className="chat-pill"
                    onClick={() => setActivePrompt(null)}
                    aria-label="Reset portfolio conversation"
                  >
                    Reset Chat
                  </button>
                )}
              </div>
            </div>
          </div>
        </motion.aside>
      </div>
    </Section>
  );
};

export default Home;
