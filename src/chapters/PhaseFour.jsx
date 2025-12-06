// src/chapters/PhaseFour.jsx
import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from "framer-motion";
import ChapterWrapper from "../components/ChapterWrapper.jsx";
import NYCSkylineTransition from "../components/transitions/NYCSkylineTransition.jsx";

/* ============================================================================
   FLOATING PETALS - Gentle and Soft
   ============================================================================ */
const FloatingPetals = ({ count = 50 }) => {
  return (
    <div className="phase4-petals-layer">
      {[...Array(count)].map((_, i) => {
        const startX = Math.random() * 100;
        const drift = Math.random() * 60 - 30;
        const duration = 15 + Math.random() * 10;
        const delay = Math.random() * 8;
        const size = 8 + Math.random() * 12;

        return (
          <motion.div
            key={`petal-${i}`}
            className="phase4-petal"
            style={{
              left: `${startX}%`,
              top: "-10vh",
              width: `${size}px`,
              height: `${size * 0.7}px`,
            }}
            animate={{
              y: ["0vh", "120vh"],
              x: [0, drift, -drift * 0.5, 0],
              rotate: [0, 180, 360, 540],
              opacity: [0, 0.9, 0.9, 0],
              scale: [0.8, 1, 0.9, 0.6],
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
   DRIFTING CLOUDS
   ============================================================================ */
const DriftingClouds = () => {
  const clouds = [
    { width: 280, height: 90, top: "15%", left: "-10%", duration: 45 },
    { width: 200, height: 70, top: "25%", right: "-8%", duration: 50 },
    { width: 240, height: 80, top: "65%", left: "-12%", duration: 55 },
    { width: 180, height: 65, top: "70%", right: "-10%", duration: 48 },
    { width: 160, height: 60, top: "40%", left: "50%", duration: 60 },
  ];

  return (
    <>
      {clouds.map((cloud, i) => (
        <motion.div
          key={`cloud-${i}`}
          className="phase4-cloud"
          style={{
            width: `${cloud.width}px`,
            height: `${cloud.height}px`,
            top: cloud.top,
            left: cloud.left,
            right: cloud.right,
          }}
          animate={{
            x: ["0vw", "110vw"],
            opacity: [0, 0.8, 0.8, 0],
          }}
          transition={{
            duration: cloud.duration,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </>
  );
};

/* ============================================================================
   LOVE BLOOM OVERLAY - Button Effect
   ============================================================================ */
const LoveBloomOverlay = ({ active, onDone }) => {
  useEffect(() => {
    if (!active) return;
    const timer = setTimeout(() => onDone?.(), 2500);
    return () => clearTimeout(timer);
  }, [active, onDone]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="phase4-bloom-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Central bloom core */}
          <motion.div
            className="phase4-bloom-core"
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: [0, 1.5, 3],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2,
              ease: [0.19, 1, 0.22, 1],
            }}
          />

          {/* Expanding rings */}
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={`ring-${i}`}
              className="phase4-bloom-ring"
              initial={{ scale: 0, opacity: 0 }}
              animate={{
                scale: [0, 2 + i * 0.5, 4 + i * 0.8],
                opacity: [0, 0.7, 0],
              }}
              transition={{
                duration: 2,
                delay: i * 0.15,
                ease: "easeOut",
              }}
            />
          ))}

          {/* Petal explosion */}
          {[...Array(60)].map((_, i) => {
            const angle = (i / 60) * Math.PI * 2;
            const distance = 150 + Math.random() * 200;

            return (
              <motion.div
                key={`bloom-petal-${i}`}
                className="phase4-bloom-petal"
                initial={{
                  x: 0,
                  y: 0,
                  opacity: 0,
                  scale: 0,
                  rotate: 0,
                }}
                animate={{
                  x: Math.cos(angle) * distance,
                  y: Math.sin(angle) * distance,
                  opacity: [0, 1, 0],
                  scale: [0, 1.2, 0],
                  rotate: [0, 180, 360],
                }}
                transition={{
                  duration: 2,
                  delay: i * 0.01,
                  ease: "easeOut",
                }}
              />
            );
          })}

          {/* Sparkle particles */}
          {[...Array(40)].map((_, i) => (
            <motion.div
              key={`sparkle-${i}`}
              className="phase4-bloom-sparkle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
              }}
              transition={{
                duration: 1.5,
                delay: Math.random() * 1,
                repeat: 2,
              }}
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* ============================================================================
   FLOATING MEMORY NOTES
   ============================================================================ */
const FloatingNote = ({ title, subtitle, position, delay }) => {
  return (
    <motion.div
      className="phase4-note"
      style={position}
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={{
        opacity: [0, 1, 0.9],
        y: [30, 0, -5, 0],
        scale: [0.9, 1],
        rotate: [position.rotate, position.rotate + 2, position.rotate],
      }}
      transition={{
        duration: 2,
        delay,
        ease: [0.19, 1, 0.22, 1],
        rotate: {
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        },
      }}
      whileHover={{
        scale: 1.08,
        rotate: 0,
        y: -10,
        boxShadow: "0 20px 50px rgba(0,0,0,0.25)",
      }}
    >
      <span className="phase4-note-title">{title}</span>
      <span className="phase4-note-sub">{subtitle}</span>
    </motion.div>
  );
};

/* ============================================================================
   FLOATING PHOTOS
   ============================================================================ */
const BloomPhoto = ({ src, label, note, position, delay }) => {
  return (
    <motion.div
      className="phase4-photo"
      style={position}
      initial={{ opacity: 0, y: 40, scale: 0.8, rotate: position.rotate }}
      animate={{
        opacity: [0, 1],
        y: [40, 0, -8, 0],
        scale: [0.8, 1.05, 1],
        rotate: [position.rotate, position.rotate + 3, position.rotate],
      }}
      transition={{
        duration: 1.8,
        delay,
        ease: [0.19, 1, 0.22, 1],
        rotate: {
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        },
      }}
      whileHover={{
        scale: 1.1,
        rotate: 0,
        zIndex: 100,
        y: -15,
      }}
    >
      <div className="phase4-photo-frame">
        <img
          src={src}
          alt={label}
          className="phase4-photo-img"
          onError={(e) => {
            e.target.style.display = "none";
          }}
        />
        <div className="phase4-photo-caption">
          <span className="phase4-photo-label">{label}</span>
          <span className="phase4-photo-note">{note}</span>
        </div>
      </div>
    </motion.div>
  );
};

/* ============================================================================
   MAIN PHASE FOUR COMPONENT
   ============================================================================ */
export default function PhaseFour() {
  const containerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [bloomActive, setBloomActive] = useState(false);
  const [journeyActive, setJourneyActive] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const bgShift = useTransform(smooth, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.85, 1], [0, 1, 1, 0.4]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setIsVisible(true),
      { threshold: 0.3 }
    );
    if (containerRef.current) obs.observe(containerRef.current);
    return () => obs.disconnect();
  }, []);

  const handleBloomClick = () => {
    setBloomActive(true);
  };

  const notes = [
    {
      title: "Little Things",
      subtitle: "Your laugh, your chaos, your warmth",
      position: { left: "10%", top: "15%", rotate: -4 },
      delay: 1.5,
    },
    {
      title: "Soft Moments",
      subtitle: "Hands held after every storm",
      position: { right: "8%", top: "18%", rotate: 5 },
      delay: 1.7,
    },
    {
      title: "New Beginnings",
      subtitle: "The day we chose to try again",
      position: { left: "12%", bottom: "12%", rotate: -3 },
      delay: 1.9,
    },
    {
      title: "Quiet Strength",
      subtitle: "Love that survived everything",
      position: { right: "10%", bottom: "15%", rotate: 4 },
      delay: 2.1,
    },
  ];

  const photos = [
    {
      src: "/assets/images/phase4-1.jpg",
      label: "Healing Together",
      note: "When we learned to listen",
      position: { left: "35%", top: "8%", rotate: -5 },
      delay: 2,
    },
    {
      src: "/assets/images/phase4-2.jpg",
      label: "Growing Stronger",
      note: "Every petal, every moment",
      position: { right: "32%", bottom: "10%", rotate: 6 },
      delay: 2.3,
    },
  ];

  return (
    <ChapterWrapper id="phase4" data-chapter="phase4">
      {/* Love bloom overlay when button is clicked */}
      <LoveBloomOverlay active={bloomActive} onDone={() => setBloomActive(false)} />

      {/* NYC skyline transition overlay for PhaseFour → PhaseFive */}
      <NYCSkylineTransition
        active={journeyActive}
        onDone={() => {
          setJourneyActive(false);
          const phase5 = document.querySelector("#phase5");
          if (phase5) {
            phase5.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }}
      />

      <motion.div
        ref={containerRef}
        className="phase4-wrapper"
        style={{ opacity }}
      >
        {/* Heavenly background */}
        <motion.div className="phase4-bg" style={{ y: bgShift }}>
          <div className="phase4-bg-gradient" />

          {/* Sun halo */}
          <motion.div
            className="phase4-bg-halo"
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.6, 0.8, 0.6],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Light rays */}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={`ray-${i}`}
              className="phase4-light-ray"
              style={{
                transform: `rotate(${i * 45}deg)`,
                transformOrigin: "50% 30%",
              }}
              animate={{
                opacity: [0.1, 0.3, 0.1],
              }}
              transition={{
                duration: 6,
                delay: i * 0.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}

          <div className="phase4-bg-softlight" />
          <FloatingPetals count={45} />
          <DriftingClouds />
        </motion.div>

        {/* Floating notes */}
        {notes.map((note, i) => (
          <FloatingNote key={`note-${i}`} {...note} />
        ))}

        {/* Floating photos */}
        {photos.map((photo, i) => (
          <BloomPhoto key={`photo-${i}`} {...photo} />
        ))}

        {/* Main content */}
        <motion.div
          className="phase4-content"
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.3, delay: 1 }}
        >
          <motion.p
            className="chapter-subheading phase4-subheading"
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 0.8, y: 0 } : {}}
            transition={{ delay: 1.2 }}
          >
            Phase Four — Love Bloom
          </motion.p>

          <motion.h2
            className="chapter-heading phase4-heading"
            initial={{ opacity: 0, y: 40 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.4 }}
          >
            When Love <span>Grew Back</span> Stronger
          </motion.h2>

          <motion.div
            className="phase4-card"
            initial={{ opacity: 0, y: 40 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.6 }}
          >
            <p className="chapter-text">
              After the storm, there was a strange quiet — not the scary kind,
              but the kind where both of us finally listened. To ourselves. To
              each other. To the fear of losing what we had.
            </p>
            <p className="chapter-text">
              We started doing small things again — sending "reached home"
              texts, choosing softer words, saying "I'm sorry" without ego, and
              "I'm here" without hesitation.
            </p>
            <p className="chapter-text" style={{ marginBottom: 0 }}>
              Bit by bit, petal by petal,
              <strong> our love grew back — calmer, kinder, and more real.</strong>
            </p>
          </motion.div>

          {/* Love Bloom Button */}
          <motion.button
            className="phase4-bloom-btn"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isVisible ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 1.9 }}
            onClick={handleBloomClick}
            whileHover={{
              scale: 1.06,
              boxShadow: "0 25px 60px rgba(236,72,153,0.5)",
            }}
            whileTap={{ scale: 0.98 }}
          >
            <motion.span
              className="phase4-bloom-heart"
              animate={{
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              💗
            </motion.span>
            <span>Let Love Bloom</span>
          </motion.button>

          {/* Continue Journey Button → triggers NYC transition */}
          <motion.button
            className="phase4-continue-btn"
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 2.2 }}
            onClick={() => setJourneyActive(true)}
            whileHover={{
              scale: 1.05,
              boxShadow: "0 20px 50px rgba(34,197,94,0.5)",
            }}
            whileTap={{ scale: 0.98 }}
          >
            <span>Continue Your Journey</span>
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              ➜
            </motion.span>
          </motion.button>

          <motion.p
            className="phase4-quote"
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 2.5 }}
          >
            Love didn't survive because it was perfect…
            <br />
            <em>it survived because we chose it, again and again.</em>
          </motion.p>
        </motion.div>
      </motion.div>
    </ChapterWrapper>
  );
}

