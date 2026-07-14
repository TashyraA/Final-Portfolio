import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const sourceLines = [
  "const portfolio = {",
  "  name: 'Tashyra',",
  "  frontend: ['React', 'JavaScript', 'CSS', 'Framer Motion'],",
  "  backend: ['Node.js', 'Express', 'REST APIs'],",
  "  database: ['MongoDB', 'PostgreSQL'],",
  "  tooling: ['Git', 'GitHub', 'Vite', 'TypeScript'],",
  "  build: () => 'full stack experiences',",
  "  deploy: true,",
  "};",
  "",
  "portfolio.ship();"
];

const CodeAnimation = () => {
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [lines, setLines] = useState([""]);

  useEffect(() => {
    const currentLine = sourceLines[lineIndex] ?? "";
    const isLineComplete = charIndex >= currentLine.length;

    let timeoutId;

    if (isLineComplete) {
      timeoutId = window.setTimeout(() => {
        if (lineIndex < sourceLines.length - 1) {
          setLines((previousLines) => [...previousLines, ""]);
          setLineIndex((previousLineIndex) => previousLineIndex + 1);
          setCharIndex(0);
        }
      }, 420);
    } else {
      timeoutId = window.setTimeout(() => {
        setLines((previousLines) => {
          const nextLines = [...previousLines];
          nextLines[lineIndex] = currentLine.slice(0, charIndex + 1);
          return nextLines;
        });
        setCharIndex((previousCharIndex) => previousCharIndex + 1);
      }, currentLine.trim() === "" ? 220 : 34);
    }

    return () => window.clearTimeout(timeoutId);
  }, [charIndex, lineIndex]);

  return (
    <motion.section
      className="code-box"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.28 }}
      transition={{ duration: 0.7 }}
    >
      <div className="code-shell">
        <div className="code-header">
          <div className="code-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <p>live / code / build</p>
        </div>

        <div className="code-content" aria-label="Coding animation">
          {lines.map((line, index) => {
            const isActiveLine = index === lineIndex;
            const isBlankLine = line === "";

            return (
              <div className="code-row" key={`${index}-${line}`}>
                <span className="code-line-number">{String(index + 1).padStart(2, "0")}</span>
                <span className={`code-line ${isActiveLine ? "is-active" : ""} ${isBlankLine ? "is-blank" : ""}`}>
                  {line}
                  {isActiveLine && !isBlankLine && <span className="code-cursor" aria-hidden="true" />}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
};

export default CodeAnimation;
