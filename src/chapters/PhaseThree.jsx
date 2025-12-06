// src/chapters/PhaseThree.jsx
import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import ChapterWrapper from "../components/ChapterWrapper.jsx";
/* ============================================================================
   ROCKET → SKY TRANSITION (PhaseThree → PhaseFour)
   ============================================================================ */
   const RocketSkyTransition = ({ active, onComplete }) => {
    useEffect(() => {
      if (!active) return;
      const t = setTimeout(() => onComplete?.(), 2200);
      return () => clearTimeout(t);
    }, [active, onComplete]);
  
    return (
      <AnimatePresence>
        {active && (
          <motion.div
            className="phase3-rocket-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            {/* vertical sky gradient scrolling up */}
            <motion.div
              className="phase3-rocket-sky"
              initial={{ backgroundPosition: "0% 0%" }}
              animate={{ backgroundPosition: ["0% 0%", "0% 80%", "0% 100%"] }}
              transition={{ duration: 2.2, ease: "easeInOut" }}
            />
  
            {/* rocket */}
            <motion.div
              className="phase3-rocket"
              initial={{ y: "40vh", scale: 1 }}
              animate={{ y: ["40vh", "0vh", "-25vh"], scale: [1, 1.05, 1] }}
              transition={{ duration: 1.6, ease: [0.19, 1, 0.22, 1] }}
            >
              <div className="phase3-rocket-body" />
              <div className="phase3-rocket-window" />
              <motion.div
                className="phase3-rocket-flame"
                animate={{
                  scaleY: [1, 1.4, 1],
                  opacity: [0.8, 1, 0.7],
                }}
                transition={{
                  duration: 0.22,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </motion.div>
  
            {/* smoke plumes */}
            <div className="phase3-rocket-smoke-layer">
              {[...Array(22)].map((_, i) => (
                <motion.div
                  key={i}
                  className="phase3-rocket-smoke"
                  style={{ left: `${42 + Math.random() * 16}%` }}
                  initial={{ y: "80vh", scale: 0.6, opacity: 0.9 }}
                  animate={{
                    y: ["80vh", "50vh", "40vh"],
                    scale: [0.6, 1.2, 1.4],
                    opacity: [0.9, 0.5, 0],
                  }}
                  transition={{
                    duration: 2,
                    delay: i * 0.03,
                    ease: "easeOut",
                  }}
                />
              ))}
            </div>
  
            {/* clouds passing downward to fake us going up */}
            <div className="phase3-rocket-cloud-layer">
              {[...Array(12)].map((_, i) => (
                <motion.div
                  key={i}
                  className="phase3-rocket-cloud"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${60 + Math.random() * 40}%`,
                  }}
                  animate={{
                    y: ["0%", "-90%"],
                    opacity: [0.9, 1, 0],
                  }}
                  transition={{
                    duration: 2.1,
                    delay: i * 0.09,
                    ease: "easeInOut",
                  }}
                />
              ))}
            </div>
  
            {/* final white flash into heaven sky */}
            <motion.div
              className="phase3-rocket-flash"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0, 0.95, 0] }}
              transition={{ duration: 2.2, times: [0, 0.6, 0.9, 1] }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    );
  };
  
/* ============================================================================
   REALISTIC STORM OVERLAY
   ============================================================================ */
const StormOverlay = ({ active, onComplete }) => {
  const [thunderLoop, setThunderLoop] = useState(false);
  const [boltPosition, setBoltPosition] = useState(55);

  useEffect(() => {
    if (!active) return;

    const mainSequence = setTimeout(() => {
      onComplete?.();
    }, 4000);

    const thunderInterval = setInterval(() => {
      setBoltPosition(Math.random() * 40 + 40);
      setThunderLoop(true);
      setTimeout(() => setThunderLoop(false), 800);
    }, Math.random() * 6000 + 5000);

    return () => {
      clearTimeout(mainSequence);
      clearInterval(thunderInterval);
    };
  }, [active, onComplete]);

  return (
    <AnimatePresence>
      {(active || thunderLoop) && (
        <motion.div
          className="phase3-storm-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: active ? 1 : 0.85 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="phase3-storm-dark"
            animate={{
              background: [
                "radial-gradient(circle at 50% 20%, rgba(20,24,45,0.98), rgba(10,10,20,1))",
                "radial-gradient(circle at 60% 30%, rgba(30,34,55,0.95), rgba(10,10,20,1))",
                "radial-gradient(circle at 50% 20%, rgba(20,24,45,0.98), rgba(10,10,20,1))",
              ],
            }}
            transition={{ duration: 3, repeat: Infinity }}
          />

          <motion.div
            className="phase3-storm-flash"
            animate={
              thunderLoop || active
                ? {
                    opacity: [0, 0.95, 0.3, 0.85, 0.1, 0.7, 0],
                    scale: [1, 1.05, 1, 1.03, 1, 1.02, 1],
                  }
                : { opacity: 0 }
            }
            transition={{
              duration: active ? 1.2 : 0.8,
              times: [0, 0.1, 0.2, 0.3, 0.5, 0.7, 1],
            }}
          />

          {/* main bolt */}
          <motion.svg
            className="phase3-storm-main-bolt"
            style={{ left: `${boltPosition}%` }}
            viewBox="0 0 10 100"
            preserveAspectRatio="none"
            initial={{ opacity: 0, scaleY: 0 }}
            animate={
              thunderLoop || active
                ? {
                    opacity: [0, 1, 0.8, 1, 0.3, 0],
                    scaleY: 1,
                  }
                : { opacity: 0 }
            }
            transition={{ duration: 0.5 }}
          >
            <defs>
              <filter id="phase3-glow">
                <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <path
              d="M5,0 L6,25 L4,25 L7,45 L3,45 L8,65 L2,65 L6,85 L4,100"
              stroke="rgba(255,255,255,0.95)"
              strokeWidth="0.8"
              fill="rgba(200,220,255,0.4)"
              filter="url(#phase3-glow)"
            />
          </motion.svg>

          {/* secondary bolts */}
          {(thunderLoop || active) &&
            [...Array(4)].map((_, i) => (
              <motion.svg
                key={i}
                className="phase3-secondary-bolt"
                style={{
                  left: `${boltPosition + (i % 2 === 0 ? i * 2 : -i * 2)}%`,
                  top: `${20 + i * 10}%`,
                }}
                viewBox="0 0 5 40"
                preserveAspectRatio="none"
                initial={{ opacity: 0, scaleY: 0 }}
                animate={{ opacity: [0, 0.8, 0.3, 0], scaleY: 1 }}
                transition={{
                  duration: 0.4,
                  delay: i * 0.08,
                }}
              >
                <path
                  d="M2,0 L3,15 L1,15 L4,30 L1,40"
                  stroke="rgba(255,255,255,0.7)"
                  strokeWidth="0.5"
                  fill="none"
                />
              </motion.svg>
            ))}

          {/* triple-layer rain */}
          <div className="phase3-rain-layer phase3-rain-front">
            {[...Array(80)].map((_, i) => (
              <div
                key={`front-${i}`}
                className="phase3-raindrop phase3-raindrop-front"
                style={{
                  left: `${(i * 3.7) % 100}%`,
                  animationDelay: `${Math.random() * 2}s`,
                  height: `${Math.random() * 15 + 35}vh`,
                }}
              />
            ))}
          </div>

          <div className="phase3-rain-layer phase3-rain-mid">
            {[...Array(60)].map((_, i) => (
              <div
                key={`mid-${i}`}
                className="phase3-raindrop phase3-raindrop-mid"
                style={{
                  left: `${(i * 4.2) % 100}%`,
                  animationDelay: `${Math.random() * 2.5}s`,
                  height: `${Math.random() * 12 + 28}vh`,
                }}
              />
            ))}
          </div>

          <div className="phase3-rain-layer phase3-rain-back">
            {[...Array(40)].map((_, i) => (
              <div
                key={`back-${i}`}
                className="phase3-raindrop phase3-raindrop-back"
                style={{
                  left: `${(i * 5.5) % 100}%`,
                  animationDelay: `${Math.random() * 3}s`,
                  height: `${Math.random() * 10 + 20}vh`,
                }}
              />
            ))}
          </div>

          {/* fog */}
          <motion.div
            className="phase3-fog phase3-fog-1"
            animate={{
              x: [0, 100, 0],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="phase3-fog phase3-fog-2"
            animate={{
              x: [0, -80, 0],
              opacity: [0.15, 0.35, 0.15],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* splashes */}
          <div className="phase3-rain-splash">
            {[...Array(30)].map((_, i) => (
              <motion.div
                key={`splash-${i}`}
                className="phase3-splash-particle"
                style={{ left: `${i * 3.3}%`, bottom: 0 }}
                animate={{
                  opacity: [0, 0.6, 0],
                  scale: [0.5, 1, 0.5],
                  y: [0, -30, 0],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: Math.random() * 1.5,
                  ease: "easeOut",
                }}
              />
            ))}
          </div>

          {/* healing bloom when storm button used */}
          {active && (
            <motion.div
              className="phase3-storm-bloom"
              initial={{ opacity: 0, scale: 0.3 }}
              animate={{
                opacity: [0, 0.8, 1],
                scale: [0.3, 1.5, 3.5],
              }}
              transition={{
                delay: 2,
                duration: 2,
                ease: [0.19, 1, 0.22, 1],
              }}
            />
          )}

          {(thunderLoop || active) && (
            <motion.div
              className="phase3-sound-wave"
              initial={{ scale: 0, opacity: 0.8 }}
              animate={{ scale: [0, 3, 6], opacity: [0.8, 0.3, 0] }}
              transition={{ duration: 1.5 }}
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* ============================================================================
   SHATTERABLE PHOTO
   ============================================================================ */
const BrokenPhoto = ({
  id,
  src,
  label,
  note,
  position,
  delay,
  isShattered,
  onShatter,
}) => {
  // center for orbit when shattered
  const orbitRadius = 150;

  if (isShattered) {
    return (
      <motion.div
        className="phase3-photo"
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: position.width || "200px",
          transform: "translate(-50%, -50%)",
        }}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{
          opacity: 1,
          scale: 1,
        }}
        transition={{ duration: 0.6 }}
      >
        {[...Array(5)].map((_, i) => {
          const angle = (i / 5) * Math.PI * 2;
          return (
            <motion.div
              key={i}
              className="phase3-photo-frame"
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                width: "110px",
                transform: "translate(-50%, -50%)",
              }}
              initial={{
                x: 0,
                y: 0,
                opacity: 0,
                scale: 0.7,
              }}
              animate={{
                x: Math.cos(angle) * orbitRadius,
                y: Math.sin(angle) * orbitRadius,
                opacity: 1,
                scale: 1,
                rotate: [0, 10, -10, 0],
              }}
              transition={{
                duration: 0.9,
                delay: delay + i * 0.08,
                ease: [0.19, 1, 0.22, 1],
                rotate: {
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }}
            >
              <div className="phase3-photo-crack-overlay" />
              <img
                src={src}
                alt={label}
                className="phase3-photo-img"
                onError={(e) => (e.target.style.display = "none")}
              />
              <div className="phase3-photo-caption">
                <span className="phase3-photo-label">{label}</span>
                <span className="phase3-photo-note">
                  {note} — one piece of the story.
                </span>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    );
  }

  // normal state
  return (
    <motion.div
      className="phase3-photo"
      style={{
        position: "absolute",
        ...position,
      }}
      initial={{ opacity: 0, y: -50, rotate: -10, scale: 0.9 }}
      animate={{
        opacity: 1,
        y: [ -50, 0, 5, 0 ],
        rotate: [-10, position.rotate || 0],
        scale: [0.9, 1.03, 1],
      }}
      transition={{
        duration: 1.5,
        delay,
        ease: [0.19, 1, 0.22, 1],
      }}
      whileHover={{
        scale: 1.05,
        rotate: 0,
        zIndex: 100,
        transition: { duration: 0.3 },
      }}
      onClick={() => onShatter(id)}
    >
      <div className="phase3-photo-frame">
        <div className="phase3-photo-crack-overlay" />
        <img
          src={src}
          alt={label}
          className="phase3-photo-img"
          onError={(e) => (e.target.style.display = "none")}
        />
        <div className="phase3-photo-caption">
          <span className="phase3-photo-label">{label}</span>
          <span className="phase3-photo-note">{note}</span>
        </div>
      </div>
    </motion.div>
  );
};

/* ============================================================================
   JOURNEY OVERLAY – PHASE THREE → PHASE FOUR
   ============================================================================ */
const JourneyOverlay = ({ active, onComplete }) => {
  useEffect(() => {
    if (!active) return;
    const t = setTimeout(() => onComplete?.(), 2600);
    return () => clearTimeout(t);
  }, [active, onComplete]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="phase3-journey-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className="phase3-journey-bg"
            initial={{ scale: 1.1 }}
            animate={{
              backgroundPosition: ["0% 0%", "100% 100%"],
              scale: [1.1, 1.02, 1.15],
            }}
            transition={{ duration: 2.4, ease: "easeInOut" }}
          />

          <motion.div
            className="phase3-journey-ring"
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{
              scale: [0.4, 1.4, 3],
              opacity: [0.8, 1, 0],
            }}
            transition={{ duration: 2, ease: [0.19, 1, 0.22, 1] }}
          />

          <motion.div
            className="phase3-journey-beam"
            initial={{ opacity: 0, scaleY: 0 }}
            animate={{
              opacity: [0, 1, 0.5, 0],
              scaleY: [0, 1.2, 1, 0.8],
            }}
            transition={{ duration: 1.8, ease: "easeInOut" }}
          />

          {[...Array(40)].map((_, i) => (
            <motion.div
              key={i}
              className="phase3-journey-petal"
              initial={{
                x: (Math.random() * 120 - 10) + "vw",
                y: "110vh",
                opacity: 0,
                scale: 0.4 + Math.random() * 0.4,
              }}
              animate={{
                y: "-10vh",
                x: "+=40",
                rotate: 260,
                opacity: [0, 1, 0.8, 0],
              }}
              transition={{
                duration: 2.2 + Math.random() * 0.4,
                delay: Math.random() * 0.3,
                ease: "easeOut",
              }}
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* ============================================================================
   MAIN PHASE THREE COMPONENT
   ============================================================================ */
export default function PhaseThree() {
  const containerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [stormActive, setStormActive] = useState(false);
  const [shatteredId, setShatteredId] = useState(null);
  const [journeyActive, setJourneyActive] = useState(false);
  const [rocketActive, setRocketActive] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const bgShift = useTransform(smooth, [0, 1], [0, -120]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.85, 1], [0, 1, 1, 0.3]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setIsVisible(true),
      { threshold: 0.3 }
    );
    if (containerRef.current) obs.observe(containerRef.current);
    return () => obs.disconnect();
  }, []);

  const handleStormClick = () => {
    setStormActive(true);
  };
  

  const handleContinueClick = () => {
    setRocketActive(true);
  
    // scroll shortly after rocket starts (overlay stays on top)
    setTimeout(() => {
      const phase4 = document.querySelector("#phase4");
      if (phase4) {
        phase4.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 800);
  };
  

  const photoPositions = [
    { left: "8%", top: "12%", rotate: -8, width: "220px" },
    { right: "8%", top: "10%", rotate: 6, width: "220px" },
    { left: "10%", bottom: "10%", rotate: -5, width: "220px" },
    { right: "10%", bottom: "12%", rotate: 7, width: "220px" },
    { left: "50%", top: "50%", rotate: -3, width: "220px", transform: "translate(-50%, -50%)" },
  ];

  return (
    <ChapterWrapper id="phase3" data-chapter="phase3">
      <StormOverlay active={stormActive} onComplete={() => setStormActive(false)} />
      <JourneyOverlay active={journeyActive} onComplete={() => setJourneyActive(false)} />
      <RocketSkyTransition
    active={rocketActive}
    onComplete={() => setRocketActive(false)}
  />

  <motion.div
    ref={containerRef}
    className="phase3-wrapper"
    style={{ opacity }}
  >
        {/* background */}
        <motion.div className="phase3-bg" style={{ y: bgShift }}>
          <div className="phase3-bg-gradient" />
          <div className="phase3-bg-clouds" />

          <div className="phase3-bg-rain">
            {[...Array(50)].map((_, i) => (
              <motion.div
                key={`bg-rain-${i}`}
                className="phase3-bg-raindrop"
                style={{ left: `${(i * 2.5) % 100}%` }}
                animate={{ y: ["-120%", "120%"] }}
                transition={{
                  duration: 3 + Math.random() * 2,
                  repeat: Infinity,
                  delay: Math.random() * 4,
                  ease: "linear",
                }}
              />
            ))}
          </div>

          <motion.div
            className="phase3-bg-glow"
            animate={{
              opacity: [0.1, 0.4, 0.15, 0.35, 0.1],
              scale: [1, 1.2, 1, 1.15, 1],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>

        {/* photos */}
        <div className="phase3-photo-container">
          <BrokenPhoto
            id={1}
            src="/assets/images/phase3-1.jpg"
            label="The First Argument"
            note="Where we both raised our voices"
            position={photoPositions[0]}
            delay={0.8}
            isShattered={shatteredId === 1}
            onShatter={setShatteredId}
          />
          <BrokenPhoto
            id={2}
            src="/assets/images/phase3-2.jpg"
            label="Silent Ride Home"
            note="Words stuck in our throats"
            position={photoPositions[1]}
            delay={1.1}
            isShattered={shatteredId === 2}
            onShatter={setShatteredId}
          />
          <BrokenPhoto
            id={3}
            src="/assets/images/phase3-3.jpg"
            label="Unread Messages"
            note="Typing... deleting... typing again"
            position={photoPositions[2]}
            delay={1.4}
            isShattered={shatteredId === 3}
            onShatter={setShatteredId}
          />
          <BrokenPhoto
            id={4}
            src="/assets/images/phase3-4.jpg"
            label="Almost the End"
            note="When we thought it was over"
            position={photoPositions[3]}
            delay={1.7}
            isShattered={shatteredId === 4}
            onShatter={setShatteredId}
          />
          <BrokenPhoto
            id={5}
            src="/assets/images/phase3-5.jpg"
            label="But We Stayed"
            note="Because losing you hurt more"
            position={photoPositions[4]}
            delay={2}
            isShattered={shatteredId === 5}
            onShatter={setShatteredId}
          />
        </div>

        {/* content */}
        <motion.div
          className="phase3-content phase3-content-shifted"
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, delay: 1 }}
        >
          <motion.p
            className="chapter-subheading"
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 0.7, y: 0 } : {}}
            transition={{ delay: 1.3 }}
          >
            Turbulences that really hurt from every angle
          </motion.p>

          <motion.h2
            className="chapter-heading phase3-heading"
            initial={{ opacity: 0, y: 40 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.5 }}
          >
            When Love Was <span>Tested</span>
          </motion.h2>

          <motion.div
            className="phase3-card"
            initial={{ opacity: 0, y: 40 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.7 }}
          >
            <p className="chapter-text">
  We weren’t always cute and soft. We snapped. We shut down.
  We replied late on purpose. We let pride talk louder than love
  more times than I want to admit.
</p>

<p className="chapter-text">
  There were nights where “goodnight” felt like “I don’t know if
  we’ll be okay after this.” My chest felt heavy, your voice felt
  far away, and even when the call ended, the fight kept echoing
  in my head.
</p>

<p className="chapter-text" style={{ marginBottom: 0 }}>
  But the storm wasn’t here to destroy us.
  <strong>It was here to show us how much it would hurt to let go.</strong>
</p>

          </motion.div>

          <motion.button
            className="phase3-storm-btn"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isVisible ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 2 }}
            onClick={handleStormClick}
            whileHover={{
              scale: 1.05,
              boxShadow:
                "0 20px 50px rgba(139,92,246,0.4), 0 0 60px rgba(59,130,246,0.3)",
            }}
            whileTap={{ scale: 0.98 }}
          >
            <motion.div
              className="phase3-storm-icon"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              ⚠️
            </motion.div>
            <span className="phase3-storm-label">
              Weather Warning: Unleash the Storm
            </span>
          </motion.button>

          <motion.button
  className="phase3-continue-btn"
  initial={{ opacity: 0, y: 20 }}
  animate={isVisible ? { opacity: 1, y: 0 } : {}}
  transition={{ delay: 2.15 }}
  whileHover={{
    scale: 1.05,
    boxShadow: "0 18px 45px rgba(251,191,36,0.5)",
  }}
  whileTap={{ scale: 0.97 }}
  onClick={handleContinueClick}
>
  <span>Continue Your Journey</span>
  <span className="phase3-continue-arrow">➜</span>
</motion.button>


          <motion.p
            className="phase3-quote"
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 2.7 }}
          >
            Some nights really did feel like the end…
<br />
<em>but those are the nights that taught us how to stay.</em>

          </motion.p>
        </motion.div>
      </motion.div>
    </ChapterWrapper>
  );
}
