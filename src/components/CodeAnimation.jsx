import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

const defaultLines = [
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

const CodeAnimation = ({ entries = [] }) => {
  const sourceLines = useMemo(() => {
    if (!entries.length) {
      return defaultLines;
    }

    return [
      "const skillSet = [",
      ...entries.map(
        (entry) =>
          `  skill(${JSON.stringify(entry.title)}, ${JSON.stringify(entry.text)}),`
      ),
      "];",
      "",
      "skillSet.forEach(showcase);"
    ];
  }, [entries]);

  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [lines, setLines] = useState([""]);
  const currentProgress = Math.min((lineIndex + (charIndex > 0 ? 1 : 0)) / sourceLines.length, 1);
  const buildState =
    lineIndex >= sourceLines.length - 1 && charIndex >= (sourceLines[sourceLines.length - 1] ?? "").length
      ? "launching"
      : currentProgress > 0.65
        ? "integrating"
        : currentProgress > 0.25
          ? "composing"
          : "typing";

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
      className="code-box code-box--featured code-box--skills"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.28 }}
      transition={{ duration: 0.7 }}
    >
      <div className="code-shell">
        <div className="code-shell-glow" aria-hidden="true" />
        <div className="code-header">
          <div>
            <div className="code-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <p className="code-header-label">live / code / build</p>
          </div>

          <div className="code-status">
            <span className="code-status-dot" />
            <span>{buildState}</span>
          </div>
        </div>

        <div className="code-editor code-editor--solo" aria-label="Coding animation">
          <div className="code-editor-badge">editor</div>

          <div className="code-editor-meta">
            <span className="code-editor-pill">typed build</span>
            <span className="code-editor-pill">state: {buildState}</span>
            <span className="code-editor-pill">motion-driven</span>
          </div>

          <div className="code-rail" aria-hidden="true">
            <div className="code-rail-fill" style={{ width: `${Math.max(12, Math.round(currentProgress * 100))}%` }} />
          </div>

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

          <div className="code-footer" aria-hidden="true">
            <span>scanning modules</span>
            <span>deploy-ready story</span>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default CodeAnimation;
