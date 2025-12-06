// src/chapters/PhaseTwo.jsx
import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from "framer-motion";
import ChapterWrapper from "../components/ChapterWrapper.jsx";
import ShatterPhoto from "../components/shatter/ShatterPhoto.jsx";

/* ============================================================================
   HEARTBEAT FX OVERLAY
   ============================================================================ */
const HeartbeatOverlay = ({ active, onComplete }) => {
  useEffect(() => {
    if (!active) return;
    const t = setTimeout(() => {
      onComplete && onComplete();
    }, 2000);
    return () => clearTimeout(t);
  }, [active, onComplete]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="phase2-heartbeat-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          {/* glowing heart pulse */}
          <motion.div
            className="phase2-heartwave-core"
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: [0.4, 1.1, 0.9], opacity: [0, 1, 0] }}
            transition={{ duration: 1.1, ease: [0.19, 1, 0.22, 1] }}
          />
          {/* radial ripples */}
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="phase2-heartwave-ring"
              initial={{ scale: 0.6, opacity: 0.7 }}
              animate={{ scale: 2.2 + i * 0.4, opacity: 0 }}
              transition={{
                duration: 1.5,
                delay: 0.1 * i,
                ease: [0.19, 1, 0.22, 1]
              }}
            />
          ))}
          {/* heartbeat line */}
          <motion.div
            className="phase2-heartwave-line"
            initial={{ opacity: 0, scaleX: 0.7 }}
            animate={{ opacity: 1, scaleX: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* ============================================================================
   JOURNEY FX OVERLAY (PhaseTwo → PhaseThree)
   ============================================================================ */
const JourneyOverlay = ({ active, onComplete }) => {
  useEffect(() => {
    if (!active) return;
    const t = setTimeout(() => {
      onComplete && onComplete();
    }, 2400);
    return () => clearTimeout(t);
  }, [active, onComplete]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="phase2-journey-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* sunset flare swoosh from right */}
          <motion.div
            className="phase2-journey-flare"
            initial={{ x: "40%", opacity: 0 }}
            animate={{ x: "0%", opacity: 1 }}
            transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
          />
          {/* petal wind */}
          {[...Array(30)].map((_, i) => {
            const size = Math.random() * 16 + 8;
            return (
              <motion.div
                key={i}
                className="phase2-journey-petal"
                style={{
                  width: size,
                  height: size * 1.3,
                  left: `${20 + Math.random() * 60}%`,
                  top: `${20 + Math.random() * 60}%`,
                }}
                initial={{ x: 0, y: 0, opacity: 0 }}
                animate={{
                  x: Math.random() * -120 - 80,
                  y: Math.random() * -80 - 40,
                  opacity: [0, 1, 0],
                  rotate: [0, 40 + Math.random() * 40],
                }}
                transition={{
                  duration: 1.8,
                  delay: Math.random() * 0.4,
                  ease: "easeOut",
                }}
              />
            );
          })}
          {/* warp circle */}
          <motion.div
            className="phase2-journey-warp"
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 2.4, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.6, delay: 0.4, ease: [0.19, 1, 0.22, 1] }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* ============================================================================
   MAIN PHASE TWO – HEARTBEAT SYNCHRONIZED (Sunset Pulse)
   ============================================================================ */
export default function PhaseTwo() {
  const containerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [heartbeatActive, setHeartbeatActive] = useState(false);
  const [journeyActive, setJourneyActive] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 30 });
  const bgShift = useTransform(smooth, [0, 1], [0, -100]);
  const fade = useTransform(scrollYProgress, [0, 0.2, 0.9, 1], [0, 1, 1, 0.4]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.25 }
    );

    if (containerRef.current) obs.observe(containerRef.current);
    return () => obs.disconnect();
  }, []);

  const triggerHeartbeat = () => {
    setHeartbeatActive(true);
  };

  const triggerJourney = () => {
    setJourneyActive(true);
    // after FX → scroll to PhaseThree
    setTimeout(() => {
      const phase3 = document.querySelector("#phase3");
      if (phase3) {
        phase3.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 2200);
  };

  return (
    <ChapterWrapper id="phase2" data-chapter="phase2">
      {/* Overlays */}
      <HeartbeatOverlay
        active={heartbeatActive}
        onComplete={() => setHeartbeatActive(false)}
      />
      <JourneyOverlay
        active={journeyActive}
        onComplete={() => setJourneyActive(false)}
      />

      <motion.div
        ref={containerRef}
        className="phase2-wrapper"
        style={{ opacity: fade }}
      >
        {/* BACKGROUND */}
        <motion.div className="phase2-bg" style={{ y: bgShift }}>
          <div className="phase2-bg-gradient" />
          <div className="phase2-bg-glow-left" />
          <div className="phase2-bg-glow-right" />
          <div className="phase2-bg-grid" />
          {/* drifting petals */}
          {[...Array(25)].map((_, i) => {
            const size = Math.random() * 10 + 6;
            return (
              <motion.div
                key={i}
                className="phase2-petal"
                style={{
                  width: size,
                  height: size * 1.4,
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  y: [0, -80, 0],
                  x: [0, Math.random() * 40 - 20, 0],
                  opacity: [0.1, 0.7, 0.1],
                  rotate: [0, 40 + Math.random() * 20, 0],
                }}
                transition={{
                  duration: 12 + Math.random() * 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: Math.random() * 3,
                }}
              />
            );
          })}
        </motion.div>

        {/* LAYOUT (clustered to the RIGHT) */}
        <div className="phase2-layout">
          {/* Visual heart + photos (still on right half, but left of text) */}
          <div className="phase2-visual">
            {/* Heart neon core */}
            <motion.div
              className="phase2-heart-core"
              animate={{
                scale: [1, 1.08, 1],
                boxShadow: [
                  "0 0 40px rgba(248, 113, 133, 0.8)",
                  "0 0 60px rgba(234, 88, 12, 0.9)",
                  "0 0 40px rgba(248, 113, 133, 0.8)"
                ],
              }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <motion.div
                className="phase2-heart-core-inner"
                animate={{ scale: [0.9, 1.1, 0.9] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              >
                ❤️
              </motion.div>
            </motion.div>

            {/* orbit ring */}
            <motion.div
              className="phase2-orbit-ring"
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
            />

            {/* orbiting photos using ShatterPhoto */}
            <div className="phase2-photo-orbit">
              <motion.div
                className="phase2-photo phase2-photo-a"
                animate={{ y: [0, -12, 0], rotate: [-4, 0, -4] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              >
                <ShatterPhoto
                  src="/assets/images/phase2-1.jpg"
                  label="First Laughs"
                  note="When we forgot the world"
                />
              </motion.div>

              <motion.div
                className="phase2-photo phase2-photo-b"
                animate={{ y: [0, 10, 0], rotate: [6, 2, 6] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              >
                <ShatterPhoto
                  src="/assets/images/phase2-2.jpg"
                  label="Side by Side"
                  note="Not close yet, but closer"
                />
              </motion.div>

              <motion.div
                className="phase2-photo phase2-photo-c"
                animate={{ y: [0, -8, 0], rotate: [-2, -5, -2] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <ShatterPhoto
                  src="/assets/images/phase2-3.jpg"
                  label="Late Night Talks"
                  note="Where hearts quietly moved"
                />
              </motion.div>
            </div>
          </div>

          {/* CONTENT (text on the extreme right) */}
          <motion.div
            className="phase2-content"
            initial={{ opacity: 0, x: 40 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.1, delay: 0.8 }}
          >
            <motion.p
              className="chapter-subheading phase2-subheading"
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 0.85, y: 0 } : {}}
              transition={{ delay: 1 }}
            >
              Do you feel the same way? - Looks Like it 🥰
            </motion.p>

            <motion.h2
              className="chapter-heading phase2-heading"
              initial={{ opacity: 0, y: 40 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1.2 }}
            >
              <span>Almost,</span> When Your Name Started Sounding Like Home.
            </motion.h2>

            <motion.div
              className="phase2-card"
              initial={{ opacity: 0, y: 40 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1.4 }}
            >
              <p className="chapter-text phase2-text">
                I don't know the exact day my brain stopped calling you
                "Just a Friend"
                And quietly switched you to "my person/...girl🫠"
                It wasn't the fireworks. It was small things. Your texts. Your voice.
                The way my day felt incomplete if I hadn't heard from you.
              </p>
              <p className="chapter-text phase2-text">
                Our calls got longer. Our goodnights got softer.
                Suddenly my playlists had you in mind, my future had you in the background
                and my heart was beating on some new rythm I'd never experienced before.
              </p>
              <p className="chapter-text phase2-text" style={{ marginBottom: 0 }}>
                I was still pretending to be “just a friend”. Somewhere between "kaa kartay?" and
                "call me when you reach"
                <strong> my heart had already chosen you.</strong>
              </p>

              {/* Heartbeat button */}
              <motion.button
                className="phase2-heart-btn"
                onClick={triggerHeartbeat}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
              >
                <div className="phase2-heart-pulse-dot" />
                <span>Tap to Feel the Heartbeat</span>
              </motion.button>
            </motion.div>

            {/* Quote */}
            <motion.p
              className="phase2-quote"
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1.8 }}
            >
              Somewhere between strangers and soulmates,
              <br />
              <em>our heartbeats quietly agreed on something. Well mine first 😔</em>
            </motion.p>

            {/* Continue button */}
            <motion.button
              className="phase2-continue-btn"
              onClick={triggerJourney}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 2 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
            >
              <span>Continue Your Journey</span>
              <span className="phase2-continue-arrow">➜</span>
            </motion.button>
          </motion.div>
        </div>
      </motion.div>
    </ChapterWrapper>
  );
}
