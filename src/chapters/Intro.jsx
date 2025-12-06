// src/chapters/Intro.jsx
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ChapterWrapper from "../components/ChapterWrapper.jsx";

/* ============================================================================
   ANIMATION VARIANTS
   ============================================================================ */

const containerVar = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.4,
      when: "beforeChildren",
    },
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    filter: "blur(20px)",
    transition: {
      duration: 1,
      ease: [0.87, 0, 0.13, 1],
    },
  },
};

const textVar = {
  hidden: {
    y: 60,
    opacity: 0,
    filter: "blur(12px)",
    scale: 0.95,
  },
  visible: {
    y: 0,
    opacity: 1,
    filter: "blur(0px)",
    scale: 1,
    transition: {
      duration: 1.4,
      ease: [0.19, 1, 0.22, 1],
      opacity: { duration: 1.2 },
      scale: { duration: 1.6, ease: [0.16, 1, 0.3, 1] },
    },
  },
};

const titleVar = {
  hidden: {
    y: 100,
    opacity: 0,
    scale: 0.9,
    rotateX: -15,
  },
  visible: {
    y: 0,
    opacity: 1,
    scale: 1,
    rotateX: 0,
    transition: {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
      opacity: { duration: 1.4 },
    },
  },
};

const labelVar = {
  hidden: {
    opacity: 0,
    letterSpacing: "0.8em",
  },
  visible: {
    opacity: 1,
    letterSpacing: "0.4em",
    transition: {
      duration: 2,
      ease: [0.19, 1, 0.22, 1],
    },
  },
};

const glowVar = {
  animate: {
    scale: [1, 1.3, 1],
    opacity: [0.2, 0.4, 0.2],
    rotate: [0, 180, 360],
    transition: {
      duration: 20,
      repeat: Infinity,
      ease: "linear",
    },
  },
};

const spotlightVar = {
  animate: {
    x: [-100, 100, -100],
    y: [-50, 100, -50],
    scale: [1, 1.2, 1],
    opacity: [0.15, 0.25, 0.15],
    transition: {
      duration: 25,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

const shimmerVar = {
  initial: { x: "-150%" },
  animate: {
    x: "150%",
    transition: {
      duration: 2,
      repeat: Infinity,
      repeatDelay: 3,
      ease: [0.19, 1, 0.22, 1],
    },
  },
};

/* ============================================================================
   BACKGROUND PARTICLES
   ============================================================================ */

const FloatingParticles = ({ count = 25 }) => {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 1,
      }}
    >
      {[...Array(count)].map((_, i) => {
        const size = Math.random() * 3 + 1;
        const duration = Math.random() * 20 + 15;
        const delay = Math.random() * 5;
        const xOffset = Math.random() * 200 - 100;

        return (
          <motion.div
            key={i}
            style={{
              position: "absolute",
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${size}px`,
              height: `${size}px`,
              borderRadius: "50%",
              background: `rgba(255, ${Math.random() * 100 + 155}, ${
                Math.random() * 50 + 157
              }, ${Math.random() * 0.4 + 0.2})`,
              filter: "blur(1px)",
            }}
            animate={{
              y: [0, -window.innerHeight - 100],
              x: [0, xOffset, -xOffset, 0],
              opacity: [0, 0.8, 0.8, 0],
              scale: [0.5, 1, 0.5],
            }}
            transition={{
              duration,
              delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        );
      })}
    </div>
  );
};

/* ============================================================================
   WATER BUBBLES DURING WARP
   ============================================================================ */

const WaterBubbles = ({ count = 18 }) => {
  return (
    <div className="intro-water-bubbles">
      {[...Array(count)].map((_, i) => {
        const size = Math.random() * 16 + 8;
        const duration = Math.random() * 1 + 1;
        const delay = Math.random() * 0.6;
        const x = Math.random() * 100;

        return (
          <motion.div
            key={i}
            className="intro-bubble"
            style={{
              width: size,
              height: size,
              left: `${x}%`,
            }}
            initial={{ y: "30vh", opacity: 0 }}
            animate={{ y: "-40vh", opacity: [0, 1, 0] }}
            transition={{
              duration,
              delay,
              ease: "easeOut",
            }}
          />
        );
      })}
    </div>
  );
};

/* ============================================================================
   MAIN INTRO COMPONENT
   ============================================================================ */

function Intro() {
  const [stage, setStage] = useState(0);
  const [showSkip, setShowSkip] = useState(true);
  const [isWarping, setIsWarping] = useState(false);

  // Stage auto progression
  useEffect(() => {
    if (stage === 0) {
      const timer = setTimeout(() => setStage(1), 4000);
      return () => clearTimeout(timer);
    }
    if (stage === 1) {
      const timer = setTimeout(() => setStage(2), 5500);
      return () => clearTimeout(timer);
    }
    if (stage === 2) {
      setShowSkip(false);
    }
  }, [stage]);

  const handleBegin = () => {
    if (isWarping) return;
    setIsWarping(true);
    setShowSkip(false);

    // Scroll during the warp
    setTimeout(() => {
      const nextChapter =
        document.querySelector("#phase1") ||
        document.querySelector('[data-chapter="phase1"]');
      if (nextChapter) {
        nextChapter.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }, 550); // synced with button blast

    // End warp
    setTimeout(() => {
      setIsWarping(false);
    }, 1600);
  };

  const handleSkip = () => {
    setStage(2);
  };

  return (
    <ChapterWrapper id="intro" minHeight="100vh">
      <div className="intro-cinematic">
        {/* BACKGROUND GLOW / PARTICLES */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            overflow: "hidden",
            pointerEvents: "none",
            zIndex: 0,
          }}
        >
          <motion.div
            variants={spotlightVar}
            animate="animate"
            style={{
              position: "absolute",
              top: "30%",
              left: "30%",
              width: "70vw",
              height: "70vw",
              maxWidth: "800px",
              maxHeight: "800px",
              background:
                "radial-gradient(circle, rgba(255,107,157,0.18) 0%, rgba(255,107,157,0.08) 30%, transparent 70%)",
              filter: "blur(80px)",
              willChange: "transform",
            }}
          />

          <motion.div
            style={{
              position: "absolute",
              bottom: "10%",
              right: "15%",
              width: "50vw",
              height: "50vw",
              maxWidth: "600px",
              maxHeight: "600px",
              background:
                "radial-gradient(circle, rgba(255,160,122,0.12) 0%, transparent 60%)",
              filter: "blur(60px)",
            }}
            animate={{
              x: [0, -80, 80, 0],
              y: [0, 60, -60, 0],
              scale: [1, 1.15, 0.95, 1],
            }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <motion.div
            variants={glowVar}
            animate="animate"
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              width: "min(80vw, 700px)",
              height: "min(80vw, 700px)",
              border: "1px solid rgba(255,255,255,0.04)",
              borderRadius: "50%",
              translate: "-50% -50%",
              pointerEvents: "none",
              willChange: "transform",
            }}
          />

          <motion.div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              width: "min(60vw, 500px)",
              height: "min(60vw, 500px)",
              border: "1px solid rgba(255,255,255,0.02)",
              borderRadius: "50%",
              translate: "-50% -50%",
              pointerEvents: "none",
            }}
            animate={{
              rotate: [0, -360],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 40,
              repeat: Infinity,
              ease: "linear",
            }}
          />

          <FloatingParticles count={25} />
        </div>

        {/* MAIN CONTENT */}
        <motion.div
          variants={containerVar}
          initial="hidden"
          animate="visible"
          exit="exit"
          style={{
            position: "relative",
            zIndex: 10,
            textAlign: "center",
            maxWidth: "900px",
            margin: "0 auto",
            padding: "0 2rem",
          }}
        >
          <AnimatePresence mode="wait">
            {stage === 0 && (
              <motion.div
                key="stage0"
                variants={containerVar}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                <motion.p variants={labelVar} className="intro-label">
                    Prologue
                </motion.p>
                <motion.h1 variants={titleVar} className="intro-heading-main">
                    <motion.span
                        style={{ display: "block", marginBottom: "0.3em" }}
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                        duration: 1.2,
                        delay: 0.6,
                        ease: [0.19, 1, 0.22, 1],
                        }}
  >
                        To You My love: After 5 Years
                    </motion.span>
                    <motion.span
                        className="intro-heading-sub"
                        style={{
                            background: "linear-gradient(135deg, #ff6b9d, #ffa07a)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            backgroundClip: "text",
                        }}
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            duration: 1.2,
                            delay: 0.9,
                            ease: [0.19, 1, 0.22, 1],
                        }}
  >
                        fairytale disguised as a website.
                    </motion.span>
                </motion.h1>
                <motion.div
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: 0.3 }}
                  transition={{
                    duration: 1.5,
                    delay: 1.5,
                    ease: [0.19, 1, 0.22, 1],
                  }}
                  style={{
                    width: "80px",
                    height: "1px",
                    background:
                      "linear-gradient(90deg, transparent, #ff6b9d, transparent)",
                    margin: "3rem auto 0",
                    transformOrigin: "center",
                  }}
                />
              </motion.div>
            )}

            {stage === 1 && (
              <motion.div
                key="stage1"
                variants={containerVar}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                <motion.p variants={textVar} className="intro-stage1-title">
                    This isn&apos;t just code.
                </motion.p>

                <motion.p variants={textVar} className="intro-stage1-sub">
                    It is the movie that plays in my head
                    <br />
                    every single time I think of you.
                </motion.p>

                <motion.div
                  style={{
                    width: "6px",
                    height: "6px",
                    borderRadius: "50%",
                    background: "#ff6b9d",
                    margin: "3rem auto 0",
                    boxShadow: "0 0 20px rgba(255,107,157,0.6)",
                  }}
                  animate={{
                    scale: [1, 1.4, 1],
                    opacity: [0.6, 1, 0.6],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </motion.div>
            )}

            {stage === 2 && (
              <motion.div
                key="stage2"
                variants={containerVar}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                <motion.h2 variants={titleVar} className="intro-stage2-title">
                    Will You Watch Our Story? One-more Time?
                </motion.h2>
                {/* BEGIN STORY BUTTON */}
                <motion.button
                  variants={textVar}
                  onClick={handleBegin}
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0 8px 30px rgba(255,107,157,0.3)",
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="intro-begin-btn"
                  style={{
                    background: "transparent",
                    border: "1.5px solid rgba(255,255,255,0.25)",
                    color: "#fff",
                    padding: "1.2rem 3rem",
                    borderRadius: "999px",
                    fontSize: "0.9rem",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    fontFamily: "var(--font-body)",
                    fontWeight: 500,
                    cursor: "pointer",
                    position: "relative",
                    overflow: "hidden",
                    boxShadow:
                      "0 4px 20px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.1)",
                    transition:
                      "all 0.4s cubic-bezier(0.19, 1, 0.22, 1)",
                  }}
                >
                  {/* shimmer */}
                  <motion.div
                    variants={shimmerVar}
                    initial="initial"
                    animate="animate"
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent)",
                      transform: "skewX(-20deg)",
                      pointerEvents: "none",
                    }}
                  />
                  {/* button ripple explosion */}
                  <AnimatePresence>
                    {isWarping && (
                      <motion.div
                        key="btn-ripple"
                        className="intro-button-ripple"
                        initial={{ scale: 0.2, opacity: 0.9 }}
                        animate={{ scale: 4.5, opacity: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{
                          duration: 0.7,
                          ease: [0.19, 1, 0.22, 1],
                        }}
                      />
                    )}
                  </AnimatePresence>

                  <span style={{ position: "relative", zIndex: 1 }}>
                    Alright, let's get to it!
                  </span>
                </motion.button>

                {/* Scroll hint */}
                <motion.div
                  variants={textVar}
                  style={{
                    marginTop: "3rem",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "0.8rem",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "0.75rem",
                      color: "rgba(255,255,255,0.4)",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                    }}
                  >
                    Scroll to explore
                  </span>

                  <motion.div
                    style={{
                      width: "20px",
                      height: "32px",
                      border:
                        "1.5px solid rgba(255,255,255,0.3)",
                      borderRadius: "12px",
                      position: "relative",
                    }}
                  >
                    <motion.div
                      style={{
                        width: "3px",
                        height: "8px",
                        background: "rgba(255,255,255,0.6)",
                        borderRadius: "2px",
                        position: "absolute",
                        left: "50%",
                        top: "6px",
                        transform: "translateX(-50%)",
                      }}
                      animate={{
                        y: [0, 12, 0],
                        opacity: [1, 0.3, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                  </motion.div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* SKIP INTRO BUTTON */}
        <AnimatePresence>
          {showSkip && stage < 2 && !isWarping && (
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 0.4, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              whileHover={{ opacity: 1, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleSkip}
              style={{
                position: "absolute",
                bottom: "3rem",
                background: "none",
                border: "none",
                color: "#fff",
                fontFamily: "var(--font-body)",
                fontSize: "0.8rem",
                cursor: "pointer",
                letterSpacing: "0.08em",
                zIndex: 20,
                textTransform: "uppercase",
                padding: "0.8rem 1.5rem",
                borderRadius: "999px",
                transition:
                  "all 0.3s cubic-bezier(0.19, 1, 0.22, 1)",
                backdropFilter: "blur(10px)",
                background: "rgba(255,255,255,0.03)",
              }}
            >
              Skip Intro
            </motion.button>
          )}
        </AnimatePresence>

        {/* GLOBAL WARP OVERLAY – PINK → WATER */}
        <AnimatePresence>
          {isWarping && (
            <motion.div
              key="intro-warp-overlay"
              className="intro-warp-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 0.3,
                ease: [0.65, 0, 0.35, 1],
              }}
            >
              {/* Pink explosion */}
              <motion.div
                className="intro-warp-pink"
                initial={{ scale: 0.2, opacity: 1 }}
                animate={{ scale: 3.5, opacity: 0 }}
                transition={{
                  duration: 0.6,
                  ease: [0.19, 1, 0.22, 1],
                }}
              />

              {/* Water depth + bubbles */}
              <motion.div
                className="intro-water-layer"
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: 0.9,
                  delay: 0.3,
                  ease: [0.19, 1, 0.22, 1],
                }}
              >
                <WaterBubbles />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </ChapterWrapper>
  );
}

export default Intro;