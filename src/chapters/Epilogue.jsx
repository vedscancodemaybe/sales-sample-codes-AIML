// src/chapters/Epilogue.jsx
import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ChapterWrapper from "../components/ChapterWrapper.jsx";

/* ============================================================================
   POEM LINES
   ============================================================================ */

const POEM_LINES = [
  { id: 1, text: "We were never the easy kind of love—", highlight: true },
  {
    id: 2,
    text: "we found each other with shy glances and stubborn hearts.",
  },
  {
    id: 3,
    text: "We tripped over distance, timing, fear, and our own sharp edges.",
  },
  { id: 4, text: "You had your storms, I had my ruins," },
  {
    id: 5,
    text: "and sometimes our tempers crashed louder than our apologies.",
  },
  {
    id: 6,
    text: 'There were nights when "us" felt like a house built on fault lines,',
  },
  {
    id: 7,
    text: "when silence sat heavy on the line and every word felt dangerous.",
  },
  {
    id: 8,
    text: "But even then, even in the worst version of us,",
  },
  {
    id: 9,
    text: "my chest still knew your name like muscle memory.",
  },
  {
    id: 10,
    text: "Two different worlds, one stubborn kind of gravity.",
    highlight: true,
  },
  {
    id: 11,
    text: "We broke a little, cried a lot, and still chose to stay—",
  },
  {
    id: 12,
    text: "not because it was easy, but because it was you.",
  },
  {
    id: 13,
    text: "If we ever forget what we survived,",
    highlight: true,
  },
  {
    id: 14,
    text: "I hope we come back to this version of us: softer, wiser,",
  },
  {
    id: 15,
    text: "still laughing, still fighting, but now on the same side.",
  },
  {
    id: 16,
    text: "I don't want a perfect love story.",
  },
  {
    id: 17,
    text: "I want the one we built from cracked pieces, shaking hands,",
  },
  {
    id: 18,
    text: "and a hundred little choices to try again.",
  },
  {
    id: 19,
    text: "Whatever tomorrow looks like—New York windows, soft mornings,",
  },
  {
    id: 20,
    text: "or just you and me against another hard day—",
  },
  {
    id: 21,
    text: "I don't just believe in love anymore.",
  },
  {
    id: 22,
    text: "I believe in what we did with it.",
    highlight: true,
  },
];

/* ============================================================================
   BIRTHDAY SURPRISE OVERLAY (SCENES 0–5)
   ============================================================================ */

const BirthdayOverlay = ({ active, onComplete }) => {
  const [scene, setScene] = useState(0);

  useEffect(() => {
    if (!active) return;

    setScene(0);
    const timers = [];
    timers.push(setTimeout(() => setScene(1), 600));   // wake → name
    timers.push(setTimeout(() => setScene(2), 3800));  // name → timeline
    timers.push(setTimeout(() => setScene(3), 9500));  // timeline → title
    timers.push(setTimeout(() => setScene(4), 14500)); // title → collage
    timers.push(setTimeout(() => setScene(5), 19500)); // collage → note
    timers.push(
      setTimeout(() => {
        onComplete?.();
      }, 23000)
    );

    return () => timers.forEach(clearTimeout);
  }, [active, onComplete]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="birthday-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Backdrop */}
          <div className="birthday-bg">
            <div className="birthday-bg-stars" />
            <div className="birthday-bg-gradient" />
          </div>

          {/* Scene 0 – wake pulse */}
          {scene === 0 && (
            <motion.div
              className="birthday-wake-pulse"
              initial={{ scale: 0, opacity: 0.6 }}
              animate={{ scale: [0, 1.5, 3], opacity: [0.6, 0.8, 0] }}
              transition={{ duration: 1.8, ease: "easeOut" }}
            />
          )}

          {/* Scene 1 – name reveal */}
          {scene === 1 && (
            <motion.div
              className="birthday-name-scene"
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.96 }}
              transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] }}
            >
              <p className="birthday-tagline">
                For the girl who grew up right in front of my eyes
              </p>
              <h2 className="birthday-name">My Babybums Cudiepie</h2>
              <p className="birthday-subtitle">
                A tiny timeline of your 21 years.
              </p>

              <motion.div
                className="birthday-name-halo"
                animate={{
                  scale: [1, 1.08, 1],
                  opacity: [0.5, 0.9, 0.5],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </motion.div>
          )}

          {/* Scene 2 – timeline */}
          {scene === 2 && (
            <motion.div
              className="birthday-timeline"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <div className="birthday-timeline-line" />
              {[
                {
                  age: "3",
                  pos: "10%",
                  caption:
                    "Tiny you, absolutely clueless about how iconic you'd be.",
                },
                {
                  age: "6",
                  pos: "25%",
                  caption:
                    "School, cartoons, chaos — main character in the making.",
                },
                {
                  age: "10",
                  pos: "40%",
                  caption: "Homework, headaches, and little victories.",
                },
                {
                  age: "13",
                  pos: "55%",
                  caption:
                    "That messy, beautiful, confusing growing-up phase.",
                },
                {
                  age: "16",
                  pos: "70%",
                  caption:
                    "Somewhere here you started turning into the you I fell for.",
                },
                {
                  age: "18",
                  pos: "82%",
                  caption:
                    "Almost-adult you, still carrying a thousand dreams.",
                },
                {
                  age: "21",
                  pos: "92%",
                  caption:
                    "Level 21 unlocked: you, fully in your main-character era.",
                },
              ].map((mark, i) => (
                <motion.div
                  key={mark.age}
                  className="birthday-timeline-mark"
                  style={{ left: mark.pos }}
                  initial={{ opacity: 0, y: 20, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.3 + i * 0.2 }}
                >
                  <div className="birthday-timeline-dot" />
                  <span className="birthday-timeline-age">
                    Age {mark.age}
                  </span>

                  <motion.div
                    className={`birthday-timeline-card ${
                      i % 2 === 0 ? "card-top" : "card-bottom"
                    }`}
                    initial={{
                      opacity: 0,
                      y: i % 2 === 0 ? 30 : -30,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      rotate: [i % 2 === 0 ? -2 : 2, 0, i % 2 === 0 ? -1 : 1],
                    }}
                    transition={{
                      duration: 0.8,
                      delay: 0.5 + i * 0.25,
                      ease: [0.19, 1, 0.22, 1],
                    }}
                  >
                    <div className="birthday-timeline-photo" />
                    <p className="birthday-timeline-caption">
                      {mark.caption}
                    </p>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Scene 3+ – main birthday title */}
          {scene >= 3 && (
            <motion.div
              className="birthday-main-title"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              <h3 className="birthday-main-heading">
                HAPPY 21<span className="superscript">ST</span> BIRTHDAY
              </h3>
              <p className="birthday-main-name">Ishita Cuddita Pasalkar</p>
              <p className="birthday-main-line">
                From baby photos to this moment — I love every version of you.
              </p>

              <motion.div
                className="birthday-main-rays"
                animate={{ rotate: [0, 8, -8, 0] }}
                transition={{
                  duration: 16,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              <div className="birthday-confetti-layer">
                {[...Array(25)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="birthday-confetti-piece"
                    initial={{
                      left: `${Math.random() * 100}%`,
                      top: "-10vh",
                      opacity: 0,
                    }}
                    animate={{
                      top: "120vh",
                      rotate: 180 + Math.random() * 180,
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 6 + Math.random() * 2,
                      delay: 0.2 + Math.random() * 1.5,
                      ease: "easeInOut",
                      repeat: Infinity,
                      repeatDelay: 4,
                    }}
                  />
                ))}
              </div>
            </motion.div>
          )}

          {/* Scene 4 – photo collage (only while scene === 4 now) */}
          {scene === 4 && (
            <motion.div
              className="birthday-collage"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              transition={{ duration: 1 }}
            >
              {[
                "Baby you, already the cutest plot twist.",
                "Teen you, trying to figure out the world and yourself.",
                "This you — the one turning 21 — I'm so proud of her.",
                "One of my favourite days. You looked so genuinely happy.",
                "Moments like this still live rent-free in my brain.",
                "If I could freeze time anywhere, it'd probably be here.",
              ].map((caption, i) => (
                <motion.div
                  key={i}
                  className={`birthday-collage-card ${
                    i === 0 ? "tall" : i === 3 ? "wide" : ""
                  }`}
                  initial={{ opacity: 0, y: 25, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    duration: 0.7,
                    delay: 0.3 + i * 0.15,
                    ease: [0.19, 1, 0.22, 1],
                  }}
                  whileHover={{ scale: 1.05, y: -8 }}
                >
                  <div className="birthday-collage-photo" />
                  <p className="birthday-collage-caption">{caption}</p>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Scene 5 – final note only (collage is gone now) */}
          {scene === 5 && (
            <motion.div
              className="birthday-final-note"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              transition={{ duration: 1 }}
            >
              <p>
                This is just 21 years in pictures.
                <br />
                But I get to see you in all the days that don&apos;t fit here
                too.
                <br />
                And I&apos;m stupidly grateful that in at least one version of
                your life, you chose me.
              </p>

              <button
                className="birthday-back-btn"
                onClick={() => onComplete?.()}
              >
                Back to our story ↓
              </button>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* ============================================================================
   MEMORY OVERLAYS (CHIPS)
   ============================================================================ */

const MemoryOverlay = ({ activeMemory, onComplete }) => {
  useEffect(() => {
    if (!activeMemory) return;
    const t = setTimeout(() => onComplete?.(), 4500);
    return () => clearTimeout(t);
  }, [activeMemory, onComplete]);

  return (
    <AnimatePresence>
      {activeMemory && (
        <motion.div
          className="epilogue-memory-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Two Different Worlds */}
          {activeMemory === "twoWorlds" && (
            <>
              <motion.div
                className="epilogue-memory-split epilogue-memory-split-left"
                initial={{ x: "-10%", opacity: 0 }}
                animate={{ x: "0%", opacity: 1 }}
                exit={{ x: "-20%", opacity: 0 }}
                transition={{ duration: 0.8 }}
              />
              <motion.div
                className="epilogue-memory-split epilogue-memory-split-right"
                initial={{ x: "10%", opacity: 0 }}
                animate={{ x: "0%", opacity: 1 }}
                exit={{ x: "20%", opacity: 0 }}
                transition={{ duration: 0.8 }}
              />
              <motion.div
                className="epilogue-memory-garden-layer"
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.div
                className="epilogue-memory-city-layer"
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.div
                className="epilogue-memory-card-glow epilogue-memory-card-glow-two"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0.6, 0] }}
                transition={{ duration: 3 }}
              />
            </>
          )}

          {/* Stormy Nights */}
          {activeMemory === "stormy" && (
            <>
              <motion.div
                className="epilogue-memory-storm-dim"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              />
              <div className="epilogue-memory-rain">
                {[...Array(40)].map((_, i) => (
                  <div
                    key={i}
                    className="epilogue-memory-raindrop"
                    style={{
                      left: `${(i * 2.7) % 100}%`,
                      animationDelay: `${i * 0.05}s`,
                    }}
                  />
                ))}
              </div>
              <motion.div
                className="epilogue-memory-light-flash"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.9, 0.2, 0.7, 0] }}
                transition={{ duration: 1.1 }}
              />
              <motion.div
                className="epilogue-memory-soundwave"
                initial={{ transform: "scaleX(0)", opacity: 0 }}
                animate={{ transform: "scaleX(1)", opacity: [0, 1, 0] }}
                transition={{ duration: 1.3, delay: 0.4 }}
              />
            </>
          )}

          {/* Love Bloom */}
          {activeMemory === "bloom" && (
            <>
              <motion.div
                className="epilogue-memory-bloom-glow"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{
                  scale: [0.8, 1.1, 1],
                  opacity: [0, 0.9, 0.6, 0],
                }}
                transition={{ duration: 3 }}
              />
              {[...Array(45)].map((_, i) => {
                const angle = (i / 45) * Math.PI * 2;
                const distance = 120 + Math.random() * 120;
                return (
                  <motion.div
                    key={i}
                    className="epilogue-memory-bloom-petal"
                    initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
                    animate={{
                      x: Math.cos(angle) * distance,
                      y: Math.sin(angle) * distance,
                      opacity: [0, 1, 0],
                      scale: [0, 1.1, 0.8],
                      rotate: [0, 180, 360],
                    }}
                    transition={{
                      duration: 3,
                      delay: i * 0.02,
                      ease: "easeOut",
                    }}
                  />
                );
              })}
              <motion.div
                className="epilogue-memory-bloom-heart"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{
                  opacity: [0, 0.6, 0],
                  scale: [0.8, 1.4, 2],
                }}
                transition={{ duration: 3 }}
              />
            </>
          )}

          {/* New York Windows */}
          {activeMemory === "nyc" && (
            <>
              <motion.div
                className="epilogue-memory-nyc-skyline"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 30 }}
                transition={{ duration: 0.9 }}
              >
                {[...Array(10)].map((_, i) => (
                  <div
                    key={i}
                    className="epilogue-memory-nyc-building"
                    style={{
                      left: `${i * 8 + 5}%`,
                      height: `${60 + Math.random() * 60}px`,
                    }}
                  >
                    <div className="epilogue-memory-nyc-windows" />
                  </div>
                ))}
              </motion.div>
              <div className="epilogue-memory-nyc-trails">
                {[...Array(6)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="epilogue-memory-nyc-trail"
                    initial={{
                      left: i % 2 === 0 ? "-20%" : "120%",
                      opacity: 0,
                    }}
                    animate={{
                      left: i % 2 === 0 ? "120%" : "-20%",
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 3,
                      delay: i * 0.3,
                      ease: "easeInOut",
                    }}
                  />
                ))}
              </div>
              <motion.div
                className="epilogue-memory-nyc-window-hint"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{
                  opacity: [0, 1, 0.4, 0],
                  scale: [0.8, 1.1, 1],
                }}
                transition={{ duration: 2.5, delay: 0.8 }}
              />
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* ============================================================================
   MAIN EPILOGUE COMPONENT
   ============================================================================ */

export default function Epilogue() {
  const [cinematicPoem, setCinematicPoem] = useState(false);
  const [activeMemory, setActiveMemory] = useState(null);
  const [poemPlayId, setPoemPlayId] = useState(0);
  const [cursorHaloPos, setCursorHaloPos] = useState({ x: 50, y: 50 });
  const [birthdayActive, setBirthdayActive] = useState(false);

  const poemAreaRef = useRef(null);

  const handleToggleCinematic = () => {
    setCinematicPoem((prev) => {
      const next = !prev;
      if (next) setPoemPlayId((id) => id + 1);
      return next;
    });
  };

  const handlePoemMouseMove = (e) => {
    if (!cinematicPoem || !poemAreaRef.current) return;
    const rect = poemAreaRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCursorHaloPos({ x, y });
  };

  return (
    <ChapterWrapper id="epilogue" data-chapter="epilogue">
      <div
        className={`epilogue-wrapper ${
          cinematicPoem ? "epilogue-wrapper--cinematic" : ""
        }`}
      >
        {/* Background */}
        <div className="epilogue-bg">
          <div className="epilogue-bg-stars" />
          <div className="epilogue-bg-vignette" />
        </div>

        {/* Birthday overlay */}
        <BirthdayOverlay
          active={birthdayActive}
          onComplete={() => {
            setBirthdayActive(false);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        />

        {/* Memory overlays */}
        <MemoryOverlay
          activeMemory={activeMemory}
          onComplete={() => setActiveMemory(null)}
        />

        {/* Main epilogue card */}
        <motion.div
          className="epilogue-card"
          initial={{ opacity: 0, scale: 0.9, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] }}
        >
          <header className="epilogue-header">
            <p className="epilogue-subheading">Epilogue — After Everything</p>
            <h2 className="epilogue-heading">Our Story Doesn&apos;t End Here</h2>
          </header>

          {/* Memory chips */}
          <div className="epilogue-memory-row">
            <button
              className="epilogue-memory-chip chip-two-worlds"
              onClick={() => setActiveMemory("twoWorlds")}
            >
              Two Different Worlds
            </button>
            <button
              className="epilogue-memory-chip chip-stormy"
              onClick={() => setActiveMemory("stormy")}
            >
              Stormy Nights
            </button>
            <button
              className="epilogue-memory-chip chip-bloom"
              onClick={() => setActiveMemory("bloom")}
            >
              Love Bloom
            </button>
            <button
              className="epilogue-memory-chip chip-nyc"
              onClick={() => setActiveMemory("nyc")}
            >
              New York Windows
            </button>
          </div>

          {/* Reflection paragraphs */}
          <div
            className={`epilogue-text-block ${
              cinematicPoem ? "epilogue-text-block--dim" : ""
            }`}
          >
            <p>
              If you ever find yourself wondering what we really were — beyond
              the jokes, the chaos, the screenshots, and the
              &quot;I&apos;m mad at you but I still love you&quot; — I want you
              to have this space.
            </p>
            <p>
              Not a fight. Not a screenshot. Not a rushed call between classes.
              Just… this. You, me, and every version of us that somehow survived
              all the storms we threw at it.
            </p>
            <p>
              This isn&apos;t me promising that we&apos;ll never fight again.
              It&apos;s me promising that even when we do, somewhere inside,
              I&apos;ll always remember this story — the full one, not just the
              hardest scenes.
            </p>
          </div>

          {/* Cinematic poem toggle */}
          <button
            className={`epilogue-cinematic-btn ${
              cinematicPoem ? "epilogue-cinematic-btn--active" : ""
            }`}
            onClick={handleToggleCinematic}
          >
            <span className="epilogue-cinematic-icon">🎬</span>
            <span>
              {cinematicPoem ? "Stop Scene Mode" : "Play Poem Like a Scene"}
            </span>
          </button>

          {/* Poem block */}
          <div
            className={`epilogue-poem-wrapper ${
              cinematicPoem ? "epilogue-poem-wrapper--active" : ""
            }`}
            ref={poemAreaRef}
            onMouseMove={handlePoemMouseMove}
          >
            {cinematicPoem && (
              <>
                <motion.div
                  className="epilogue-poem-spotlight"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6 }}
                />
                <motion.div
                  className="epilogue-poem-cursor-halo"
                  style={{
                    left: `${cursorHaloPos.x}%`,
                    top: `${cursorHaloPos.y}%`,
                  }}
                  animate={{ x: "-50%", y: "-50%" }}
                  transition={{ type: "tween", duration: 0 }}
                />
              </>
            )}

            <div className="epilogue-poem">
              {cinematicPoem
                ? POEM_LINES.map((line, index) => (
                    <motion.p
                      key={`${poemPlayId}-${line.id}`}
                      className={`epilogue-poem-line ${
                        line.highlight
                          ? "epilogue-poem-line--highlight-strong"
                          : ""
                      }`}
                      initial={{ opacity: 0, y: 10, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{
                        duration: 0.6,
                        delay: 0.25 + index * 0.25,
                        ease: [0.19, 1, 0.22, 1],
                      }}
                    >
                      {line.text}
                    </motion.p>
                  ))
                : POEM_LINES.map((line) => (
                    <p
                      key={line.id}
                      className={`epilogue-poem-line ${
                        line.highlight
                          ? "epilogue-poem-line--highlight-soft"
                          : ""
                      }`}
                    >
                      {line.text}
                    </p>
                  ))}
            </div>
          </div>

          {/* Closing + surprise button */}
          <div className="epilogue-footer">
            <p>
              If someday we&apos;re sitting by a window in New York, coffee in
              hand, laughing about how dramatic we were at twenty—<br />
              I hope you remember that this wasn&apos;t just a website.
              <br />
              It was me, trying my best to show you just how much you&apos;ve
              always meant to me.
            </p>

            <button
              className="epilogue-surprise-btn"
              onClick={() => setBirthdayActive(true)}
            >
              <span>Here&apos;s a surprise</span>
              <span className="epilogue-surprise-emoji">🎁</span>
            </button>
          </div>
        </motion.div>
      </div>
    </ChapterWrapper>
  );
}
