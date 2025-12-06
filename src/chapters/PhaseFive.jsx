// src/chapters/PhaseFive.jsx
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
   BACKGROUND – NYC SKYLINE + PARALLAX
   ============================================================================ */
const NYCSkyBackground = ({ skylineY, starsY }) => {
  return (
    <motion.div className="phase5-bg">
      {/* Gradient sky */}
      <motion.div
        className="phase5-bg-gradient"
        style={{ y: skylineY }}
      />

      {/* Stars / distant particles */}
      <motion.div className="phase5-stars-layer" style={{ y: starsY }}>
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={`star-${i}`}
            className="phase5-star"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 40}%`,
              opacity: Math.random() * 0.6 + 0.2,
              width: `${Math.random() * 2 + 1}px`,
              height: `${Math.random() * 2 + 1}px`,
            }}
            animate={{
              opacity: [0.2, 1, 0.3],
              scale: [1, 1.4, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 2,
            }}
          />
        ))}
      </motion.div>

      {/* Skyline silhouettes */}
      <motion.div className="phase5-skyline" style={{ y: skylineY }}>
        {/* Base buildings */}
        {[...Array(12)].map((_, i) => {
          const height = 120 + Math.random() * 120;
          const width = 40 + Math.random() * 30;
          const left = i * 8 + Math.random() * 3;

          return (
            <div
              key={`building-base-${i}`}
              className="phase5-building-base"
              style={{
                left: `${left}%`,
                height: `${height}px`,
                width: `${width}px`,
              }}
            >
              {/* Windows */}
              {[...Array(30)].map((__, j) => (
                <motion.div
                  key={`window-${i}-${j}`}
                  className="phase5-window-dot"
                  style={{
                    top: `${(j * 6) % 100}%`,
                    left: `${(j * 7) % 70}%`,
                  }}
                  animate={{
                    opacity: [0.1, 1, 0.3],
                  }}
                  transition={{
                    duration: 3 + Math.random() * 3,
                    repeat: Infinity,
                    delay: Math.random() * 3,
                  }}
                />
              ))}
            </div>
          );
        })}

        {/* Empire-State-like silhouette */}
        <div className="phase5-building-icon phase5-building-empire">
          <div className="phase5-building-spire" />
        </div>

        {/* One-World-Tower-like silhouette */}
        <div className="phase5-building-icon phase5-building-tower">
          <div className="phase5-building-spire phase5-spire-tall" />
        </div>
      </motion.div>

      {/* Distant air traffic */}
      <div className="phase5-air-traffic-layer">
        {[...Array(2)].map((_, i) => (
          <motion.div
            key={`plane-${i}`}
            className="phase5-plane"
            initial={{ x: "-10%", y: `${15 + i * 10}%`, opacity: 0 }}
            animate={{
              x: "110%",
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration: 20 + i * 8,
              repeat: Infinity,
              ease: "linear",
              delay: i * 5,
            }}
          />
        ))}
      </div>
    </motion.div>
  );
};

/* ============================================================================
   FLOATING FUTURE POLAROIDS
   ============================================================================ */
const FuturePhoto = ({ src, label, note, position, delay }) => {
  return (
    <motion.div
      className="phase5-photo"
      style={position}
      initial={{ opacity: 0, y: 30, scale: 0.85, rotate: position.rotate }}
      animate={{
        opacity: [0, 1, 1],
        y: [30, 0, -6, 0],
        scale: [0.85, 1.05, 1],
        rotate: [
          position.rotate,
          position.rotate + 3,
          position.rotate - 2,
          position.rotate,
        ],
      }}
      transition={{
        duration: 2,
        delay,
        ease: [0.19, 1, 0.22, 1],
        rotate: {
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        },
      }}
      whileHover={{
        scale: 1.12,
        rotate: 0,
        y: -16,
        zIndex: 100,
      }}
    >
      <div className="phase5-photo-frame">
        <div className="phase5-photo-overlay" />
        <img
          src={src}
          alt={label}
          className="phase5-photo-img"
          onError={(e) => {
            e.target.style.display = "none";
          }}
        />
        <div className="phase5-photo-caption">
          <span className="phase5-photo-label">{label}</span>
          <span className="phase5-photo-note">{note}</span>
        </div>
      </div>
    </motion.div>
  );
};

/* ============================================================================
   CAREER & FINANCE TAGS
   ============================================================================ */
const CareerTag = ({ icon, title, subtitle, delay }) => (
  <motion.div
    className="phase5-career-tag"
    initial={{ opacity: 0, y: -10, scale: 0.9 }}
    animate={{
      opacity: 1,
      y: 0,
      scale: 1,
    }}
    transition={{
      duration: 1,
      delay,
      ease: [0.19, 1, 0.22, 1],
    }}
    whileHover={{
      scale: 1.05,
      boxShadow: "0 12px 30px rgba(15,23,42,0.4)",
    }}
  >
    <span className="phase5-career-icon">{icon}</span>
    <div className="phase5-career-text">
      <span className="phase5-career-title">{title}</span>
      <span className="phase5-career-subtitle">{subtitle}</span>
    </div>
  </motion.div>
);

const FinanceChip = () => (
  <motion.div
    className="phase5-finance-chip"
    initial={{ opacity: 0, y: -10, scale: 0.9 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ duration: 1, delay: 1.4 }}
    whileHover={{
      scale: 1.04,
      boxShadow: "0 18px 45px rgba(22,163,74,0.4)",
    }}
  >
    <div className="phase5-finance-row">
      <span className="phase5-finance-label">Net Worth</span>
      <span className="phase5-finance-value">$∞</span>
    </div>
    <div className="phase5-finance-row">
      <span className="phase5-finance-label">Monthly Peace</span>
      <span className="phase5-finance-pill">Paid in Full</span>
    </div>
  </motion.div>
);

/* ============================================================================
   PENTHOUSE WINDOW
   ============================================================================ */
const PenthouseWindow = ({ mousePos }) => {
  const glowX = (mousePos.x - 0.5) * 40;
  const glowY = (mousePos.y - 0.5) * 30;

  return (
    <motion.div className="phase5-window">
      <motion.div
        className="phase5-window-inner"
        animate={{
          scale: [1, 1.01, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {/* Interior glow & shapes */}
        <div className="phase5-window-gradient" />
        <div className="phase5-window-shape phase5-window-sofa" />
        <div className="phase5-window-shape phase5-window-lamp" />
        <div className="phase5-window-shape phase5-window-plant" />

        {/* Cursor glow */}
        <motion.div
          className="phase5-window-cursor-glow"
          style={{
            x: glowX,
            y: glowY,
          }}
        />
      </motion.div>

      {/* Window sill */}
      <div className="phase5-window-sill" />
    </motion.div>
  );
};

/* ============================================================================
   DESTINATION BUTTON OVERLAY (Local cinematic pulse)
   ============================================================================ */
const DestinationPulseOverlay = ({ active, onDone }) => {
  useEffect(() => {
    if (!active) return;
    const t = setTimeout(() => onDone?.(), 1800);
    return () => clearTimeout(t);
  }, [active, onDone]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="phase5-destination-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Light pulse in window area */}
          <motion.div
            className="phase5-destination-core"
            initial={{ scale: 0.2, opacity: 0 }}
            animate={{
              scale: [0.2, 1.5, 3],
              opacity: [0, 0.7, 0],
            }}
            transition={{
              duration: 1.4,
              ease: [0.19, 1, 0.22, 1],
            }}
          />

          {/* Route map mini overlay */}
          <motion.div
            className="phase5-route-map"
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="phase5-route-map-inner">
              <span className="phase5-route-title">Journey Complete</span>
              <div className="phase5-route-line">
                <span className="phase5-route-dot phase5-route-dot-from">
                  ●
                </span>
                <span className="phase5-route-path" />
                <span className="phase5-route-dot phase5-route-dot-to">
                  ★
                </span>
              </div>
              <span className="phase5-route-label">
                From late-night calls in India → to mornings in New York.
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* ============================================================================
   MAIN PHASE FIVE COMPONENT
   ============================================================================ */
export default function PhaseFive() {
  const containerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const [destinationActive, setDestinationActive] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
  });

  const skylineY = useTransform(smooth, [0, 1], [0, -100]);
  const starsY = useTransform(smooth, [0, 1], [0, -60]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.85, 1], [
    0,
    1,
    1,
    0.4,
  ]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setIsVisible(true),
      { threshold: 0.3 }
    );
    if (containerRef.current) obs.observe(containerRef.current);
    return () => obs.disconnect();
  }, []);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setMousePos({ x, y });
  };

  const handleDestinationClick = () => {
    setDestinationActive(true);
  };

  const handleContinueClick = () => {
    const epilogue = document.querySelector("#epilogue");
    if (epilogue) {
      epilogue.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const photos = [
    {
      src: "/assets/images/phase5-1.jpg",
      label: "Our Penthouse",
      note: "Above the noise, inside our peace",
      position: { left: "8%", bottom: "14%", rotate: -6 },
      delay: 1.6,
    },
    {
      src: "/assets/images/phase5-2.jpg",
      label: "Central Park Mornings",
      note: "Coffee, greens, and hand-in-hand",
      position: { left: "16%", top: "18%", rotate: 4 },
      delay: 1.9,
    },
    {
      src: "/assets/images/phase5-3.jpg",
      label: "Home Office Nights",
      note: "ML models & bug reports",
      position: { right: "10%", bottom: "18%", rotate: 5 },
      delay: 2.1,
    },
    {
      src: "/assets/images/phase5-4.jpg",
      label: "Weekend Walks",
      note: "Just us and this city",
      position: { right: "18%", top: "20%", rotate: -3 },
      delay: 2.3,
    },
  ];

  return (
    <ChapterWrapper id="phase5" data-chapter="phase5">
      <DestinationPulseOverlay
        active={destinationActive}
        onDone={() => setDestinationActive(false)}
      />

      <motion.div
        ref={containerRef}
        className="phase5-wrapper"
        style={{ opacity }}
        onMouseMove={handleMouseMove}
      >
        {/* BACKGROUND */}
        <NYCSkyBackground skylineY={skylineY} starsY={starsY} />

        {/* PENTHOUSE WINDOW */}
        <PenthouseWindow mousePos={mousePos} />

        {/* FLOATING PHOTOS */}
        {photos.map((p, i) => (
          <FuturePhoto key={`photo-${i}`} {...p} />
        ))}

        {/* CONTENT */}
        <motion.div
          className="phase5-content"
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.3, delay: 1 }}
        >
          {/* Career / HUD tags */}
          <div className="phase5-tags-row">
            <CareerTag
              icon="💼"
              title="ML Engineer · NYC"
              subtitle="Building the future"
              delay={1.1}
            />
            <CareerTag
              icon="🛡️"
              title="Ethical Hacker · NYC"
              subtitle="Protecting the future"
              delay={1.2}
            />
            <FinanceChip />
          </div>

          <motion.p
            className="chapter-subheading phase5-subheading"
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 0.85, y: 0 } : {}}
            transition={{ delay: 1.3 }}
          >
            Phase Five — Destination: New York City
          </motion.p>

          <motion.h2
            className="chapter-heading phase5-heading"
            initial={{ opacity: 0, y: 40 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.5 }}
          >
            Living Our <span>New York Dream</span>
          </motion.h2>

          <motion.div
            className="phase5-card"
            initial={{ opacity: 0, y: 40 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.7 }}
          >
            <p className="chapter-text">
              We used to talk about this city like it was another universe.
              Somewhere far away, where people like us just visited for a week
              and then went back home.
            </p>
            <p className="chapter-text">
              But now… it’s the view outside our window. You’re debugging
              models that touch millions of lives. I’m breaking systems so
              companies can build safer ones. Our morning commute is just from
              the bedroom to our desks, coffee in hand, the city humming quietly
              below us.
            </p>
            <p className="chapter-text">
              Our names share the same last name on the mailbox. There’s a
              photo frame on the shelf from a wedding that once felt impossible.
              The apartment isn’t just beautiful. It’s{" "}
              <strong>ours</strong> — every plant, every mug, every inside joke
              on the fridge.
            </p>
          </motion.div>

          {/* Destination Button */}
          <motion.button
            className="phase5-destination-btn"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={isVisible ? { opacity: 1, scale: 1, y: 0 } : {}}
            transition={{ delay: 2.1 }}
            onClick={handleDestinationClick}
            whileHover={{
              scale: 1.06,
              boxShadow:
                "0 20px 60px rgba(59,130,246,0.5), 0 0 40px rgba(251,113,133,0.6)",
            }}
            whileTap={{ scale: 0.97 }}
          >
            <div className="phase5-destination-glow" />
            <span className="phase5-destination-label">
              Destination: New York City
            </span>
            <motion.span
              className="phase5-destination-icon"
              animate={{ x: [0, 6, 0] }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              ✈️
            </motion.span>
          </motion.button>

          {/* Quote */}
          <motion.p
            className="phase5-quote"
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 2.4 }}
          >
            Outside, New York never sleeps.
            <br />
            <em>Inside, we finally rest.</em>
          </motion.p>

          {/* Continue to Epilogue */}
          <motion.button
            className="phase5-continue-btn"
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 2.7 }}
            onClick={handleContinueClick}
            whileHover={{
              scale: 1.05,
              boxShadow: "0 18px 45px rgba(148,163,184,0.4)",
            }}
            whileTap={{ scale: 0.97 }}
          >
            <span>Continue to Epilogue</span>
            <motion.span
              animate={{ x: [0, 6, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              ➜
            </motion.span>
          </motion.button>
        </motion.div>
      </motion.div>
    </ChapterWrapper>
  );
}