
import {
  motion,
  useInView,
  useReducedMotion
} from "framer-motion";

import {
  useEffect,
  useMemo,
  useRef,
  useState
} from "react";

const defaultLines = [
  "const portfolio = {",
  "  name: 'Tashyra',",
  "  frontend: ['React', 'JavaScript', 'TypeScript'],",
  "  backend: ['Node.js', 'Express', 'REST APIs'],",
  "  database: ['MongoDB', 'PostgreSQL'],",
  "  integrations: ['Stripe', 'Resend', 'Neon'],",
  "  tooling: ['Git', 'GitHub', 'Vite', 'Vercel'],",
  "  build: () => 'meaningful digital solutions',",
  "  deploy: true,",
  "};",
  "",
  "portfolio.ship();"
];

const CHARACTERS_PER_TICK = 8;
const TYPING_SPEED = 16;

const CodeAnimation = ({ entries = [] }) => {
  const sectionRef = useRef(null);

  const prefersReducedMotion = useReducedMotion();

  const isInView = useInView(sectionRef, {
    once: true,
    amount: 0.1
  });

  const [position, setPosition] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [viewMode, setViewMode] = useState("code");
  const [searchQuery, setSearchQuery] = useState("");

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

  const sourceCode = useMemo(
    () => sourceLines.join("\n"),
    [sourceLines]
  );

  const totalCharacters = sourceCode.length;

  const visiblePosition = prefersReducedMotion
    ? totalCharacters
    : Math.min(position, totalCharacters);

  const isComplete =
    visiblePosition >= totalCharacters;

  const currentProgress = totalCharacters
    ? visiblePosition / totalCharacters
    : 1;

  const progressPercentage = Math.round(
    currentProgress * 100
  );

  const visibleLines = useMemo(() => {
    return sourceCode
      .slice(0, visiblePosition)
      .split("\n");
  }, [sourceCode, visiblePosition]);

  const filteredEntries = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) {
      return entries;
    }

    return entries.filter((entry) =>
      `${entry.title} ${entry.text}`
        .toLowerCase()
        .includes(query)
    );
  }, [entries, searchQuery]);

  const buildState = isComplete
    ? "complete"
    : isPaused
      ? "paused"
      : !isInView
        ? "ready"
        : viewMode === "skills"
          ? "browsing"
          : currentProgress > 0.75
            ? "finalizing"
            : currentProgress > 0.45
              ? "integrating"
              : currentProgress > 0.15
                ? "composing"
                : "typing";

  useEffect(() => {
    if (
      !isInView ||
      isPaused ||
      prefersReducedMotion ||
      viewMode !== "code" ||
      position >= totalCharacters
    ) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setPosition((previousPosition) =>
        Math.min(
          previousPosition + CHARACTERS_PER_TICK,
          totalCharacters
        )
      );
    }, TYPING_SPEED);

    return () => window.clearTimeout(timeoutId);
  }, [
    isInView,
    isPaused,
    prefersReducedMotion,
    viewMode,
    position,
    totalCharacters
  ]);

  const handleShowAll = () => {
    setPosition(totalCharacters);
    setIsPaused(false);
  };

  const handleReplay = () => {
    setPosition(0);
    setIsPaused(false);
    setViewMode("code");
    setSearchQuery("");
  };

  const handleViewChange = (mode) => {
    setViewMode(mode);
    setSearchQuery("");
  };

  const controlButtonStyle = {
    appearance: "none",
    border: "1px solid rgba(242, 181, 255, 0.25)",
    borderRadius: "8px",
    background: "rgba(242, 181, 255, 0.06)",
    color: "#f2b5ff",
    padding: "8px 13px",
    fontSize: "0.75rem",
    fontFamily: "inherit",
    cursor: "pointer",
    lineHeight: 1.4
  };

  const activeButtonStyle = {
    ...controlButtonStyle,
    background: "rgba(242, 181, 255, 0.16)",
    borderColor: "#f2b5ff"
  };

  return (
    <motion.section
      ref={sectionRef}
      className="code-box code-box--featured code-box--skills"
      aria-label="Technical and professional skills showcase"
      initial={
        prefersReducedMotion
          ? false
          : { opacity: 0, y: 24 }
      }
      whileInView={{
        opacity: 1,
        y: 0
      }}
      viewport={{
        once: true,
        amount: 0.1
      }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.7
      }}
    >
      <div className="code-shell">
        <div
          className="code-shell-glow"
          aria-hidden="true"
        />

        {/* TERMINAL HEADER */}

        <div className="code-header">
          <div>
            <div
              className="code-dots"
              aria-hidden="true"
            >
              <span />
              <span />
              <span />
            </div>

            <p className="code-header-label">
              skills / development / technology
            </p>
          </div>

          <div className="code-status">
            <span
              className="code-status-dot"
              aria-hidden="true"
            />

            <span>{buildState}</span>
          </div>
        </div>

        {/* VIEW CONTROLS */}

        <div
          className="code-view-controls"
          role="group"
          aria-label="Skills display options"
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "8px",
            padding: "12px 16px",
            borderBottom:
              "1px solid rgba(242, 181, 255, 0.12)"
          }}
        >
          <button
            type="button"
            aria-pressed={viewMode === "code"}
            onClick={() => handleViewChange("code")}
            style={
              viewMode === "code"
                ? activeButtonStyle
                : controlButtonStyle
            }
          >
            {"</>"} Code View
          </button>

          {entries.length > 0 && (
            <button
              type="button"
              aria-pressed={viewMode === "skills"}
              onClick={() => handleViewChange("skills")}
              style={
                viewMode === "skills"
                  ? activeButtonStyle
                  : controlButtonStyle
              }
            >
              Browse Skills
            </button>
          )}

          {entries.length > 0 && (
            <span
              style={{
                marginLeft: "auto",
                color: "#8ad7ff",
                fontSize: "0.72rem"
              }}
            >
              {entries.length} skills
            </span>
          )}
        </div>

        {/* ANIMATED CODE VIEW */}

        {viewMode === "code" && (
          <div
            className="code-editor code-editor--solo"
            aria-label="Animated skills code editor"
          >
            <div className="code-editor-badge">
              editor
            </div>

            <div className="code-editor-meta">
              <span className="code-editor-pill">
                skills.js
              </span>

              <span className="code-editor-pill">
                state: {buildState}
              </span>

              <span className="code-editor-pill">
                {progressPercentage}%
              </span>
            </div>

            {/* ANIMATION PROGRESS */}

            <div
              className="code-rail"
              role="progressbar"
              aria-label="Skills animation progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progressPercentage}
            >
              <div
                className="code-rail-fill"
                style={{
                  width: `${progressPercentage}%`
                }}
              />
            </div>

            {/* ANIMATION CONTROLS */}

            <div
              className="code-animation-controls"
              role="group"
              aria-label="Code animation controls"
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "8px",
                margin: "12px 0 18px"
              }}
            >
              {!isComplete && !prefersReducedMotion && (
                <>
                  <button
                    type="button"
                    style={controlButtonStyle}
                    onClick={() =>
                      setIsPaused(
                        (previousValue) => !previousValue
                      )
                    }
                  >
                    {isPaused ? "▶ Resume" : "Ⅱ Pause"}
                  </button>

                  <button
                    type="button"
                    style={controlButtonStyle}
                    onClick={handleShowAll}
                  >
                    Show All Skills
                  </button>
                </>
              )}

              {isComplete && !prefersReducedMotion && (
                <button
                  type="button"
                  style={controlButtonStyle}
                  onClick={handleReplay}
                >
                  ↻ Replay Animation
                </button>
              )}
            </div>

            {/* CODE LINES */}

            <div
              className="code-output"
              aria-hidden={entries.length > 0 ? true : undefined}
              style={{
                maxHeight: "460px",
                overflowY: "auto",
                overflowX: "auto",
                scrollbarWidth: "thin"
              }}
            >
              {visibleLines.map((line, index) => {
                const isActiveLine =
                  index === visibleLines.length - 1 &&
                  !isComplete;

                const isBlankLine = line === "";

                return (
                  <div
                    className="code-row"
                    key={index}
                  >
                    <span
                      className="code-line-number"
                      aria-hidden="true"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span
                      className={`code-line ${
                        isActiveLine ? "is-active" : ""
                      } ${
                        isBlankLine ? "is-blank" : ""
                      }`}
                    >
                      {line}

                      {isActiveLine &&
                        !isPaused &&
                        !prefersReducedMotion && (
                          <span
                            className="code-cursor"
                            aria-hidden="true"
                          />
                        )}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* COMPLETION MESSAGE */}

            {isComplete && (
              <div
                role="status"
                style={{
                  marginTop: "18px",
                  padding: "12px 14px",
                  borderRadius: "8px",
                  border:
                    "1px solid rgba(158, 240, 200, 0.2)",
                  background:
                    "rgba(158, 240, 200, 0.06)",
                  color: "#9ef0c8",
                  fontSize: "0.8rem"
                }}
              >
                ✓ Build complete.{" "}

                {entries.length > 0
                  ? `${entries.length} skills successfully loaded.`
                  : "Portfolio successfully loaded."}
              </div>
            )}
          </div>
        )}

        {/* SEARCHABLE SKILLS VIEW */}

        {viewMode === "skills" && (
          <div
            className="code-editor code-editor--solo"
            aria-label="Searchable technical skills"
          >
            <div className="code-editor-badge">
              explorer
            </div>

            <div className="code-editor-meta">
              <span className="code-editor-pill">
                skillSet
              </span>

              <span className="code-editor-pill">
                {filteredEntries.length} results
              </span>
            </div>

            <div
              className="skills-search"
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                margin: "16px 0"
              }}
            >
              <label
                htmlFor="portfolio-skills-search"
                style={{
                  color: "#f2b5ff",
                  fontSize: "0.75rem"
                }}
              >
                Search technical and professional skills
              </label>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "8px"
                }}
              >
                <input
                  id="portfolio-skills-search"
                  type="search"
                  value={searchQuery}
                  placeholder="Try React, Stripe, SQL, support..."
                  onChange={(event) =>
                    setSearchQuery(event.target.value)
                  }
                  style={{
                    flex: "1 1 180px",
                    minWidth: 0,
                    width: "100%",
                    padding: "12px 14px",
                    borderRadius: "10px",
                    border:
                      "1px solid rgba(242, 181, 255, 0.25)",
                    background: "rgba(255, 255, 255, 0.04)",
                    color: "#f4eafa",
                    fontFamily: "inherit",
                    fontSize: "0.85rem"
                  }}
                />

                {searchQuery && (
                  <button
                    type="button"
                    style={controlButtonStyle}
                    onClick={() => setSearchQuery("")}
                  >
                    Clear
                  </button>
                )}
              </div>

              <p
                aria-live="polite"
                style={{
                  color: "#8ad7ff",
                  fontSize: "0.72rem",
                  margin: 0
                }}
              >
                Showing {filteredEntries.length} of{" "}
                {entries.length} skills
              </p>
            </div>

            <div
              className="skills-explorer-grid"
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(min(100%, 230px), 1fr))",
                gap: "12px",
                maxHeight: "460px",
                overflowY: "auto",
                scrollbarWidth: "thin",
                paddingRight: "6px"
              }}
            >
              {filteredEntries.map((entry) => (
                <article
                  key={entry.title}
                  className="skills-explorer-card"
                  style={{
                    padding: "16px",
                    borderRadius: "12px",
                    border:
                      "1px solid rgba(242, 181, 255, 0.16)",
                    background:
                      "rgba(242, 181, 255, 0.04)"
                  }}
                >
                  <h3
                    style={{
                      color: "#f2b5ff",
                      fontSize: "0.9rem",
                      fontWeight: 600,
                      lineHeight: 1.5,
                      margin: "0 0 8px"
                    }}
                  >
                    {entry.title}
                  </h3>

                  <p
                    style={{
                      color: "#e5dcec",
                      fontSize: "0.8rem",
                      lineHeight: 1.7,
                      margin: 0
                    }}
                  >
                    {entry.text}
                  </p>
                </article>
              ))}
            </div>

            {filteredEntries.length === 0 && (
              <div
                style={{
                  padding: "30px 16px",
                  textAlign: "center",
                  color: "#e5dcec"
                }}
              >
                <p>No matching skills found.</p>

                <button
                  type="button"
                  style={controlButtonStyle}
                  onClick={() => setSearchQuery("")}
                >
                  View All Skills
                </button>
              </div>
            )}
          </div>
        )}

        {/* TERMINAL FOOTER */}

        <div
          className="code-showcase-footer"
          style={{
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "8px",
            padding: "12px 16px",
            borderTop:
              "1px solid rgba(242, 181, 255, 0.12)",
            fontSize: "0.7rem",
            color: "#8ad7ff"
          }}
        >
          <span>
            Built with curiosity. Driven by purpose.
          </span>

          <span>
            {viewMode === "code"
              ? "JavaScript · UTF-8"
              : "Skills Explorer"}
          </span>
        </div>
      </div>
    </motion.section>
  );
};

export default CodeAnimation;
