// src/chapters/PhaseOne.jsx
import React, { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import ChapterWrapper from "../components/ChapterWrapper.jsx";
import FloatingPhotos from "../components/shatter/FloatingPhotos.jsx";
import ElectricBloomTransition from "../components/transitions/ElectricBloomTransition.jsx";

/* ============================================================================ */
/* GARDEN LEAVES (background floating elements) */
/* ============================================================================ */
const GardenLeaves = ({ count = 18 }) => {
  return (
    <>
      {[...Array(count)].map((_, i) => {
        const size = Math.random() * 15 + 8;
        const dur = Math.random() * 15 + 12;

        return (
          <motion.div
            key={`leaf-${i}`}
            className="phase1-leaf"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${size}px`,
              height: `${size}px`
            }}
            animate={{
              y: [0, -window.innerHeight - 200],
              x: [0, Math.random() * 80 - 40],
              rotate: [0, 360],
              opacity: [0, 0.8, 0]
            }}
            transition={{
              duration: dur,
              delay: Math.random() * 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        );
      })}
    </>
  );
};

/* ============================================================================ */
/* CITY LIGHTS */
/* ============================================================================ */
const CityLights = ({ count = 30 }) => {
  return (
    <>
      {[...Array(count)].map((_, i) => {
        const size = Math.random() * 3 + 1.5;
        return (
          <motion.div
            key={`city-light-${i}`}
            className="phase1-city-light"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: size,
              height: size
            }}
            animate={{
              opacity: [0.3, 1, 0.3],
              scale: [1, 1.4, 1]
            }}
            transition={{
              duration: Math.random() * 2 + 1.4,
              repeat: Infinity
            }}
          />
        );
      })}
    </>
  );
};

/* ============================================================================ */
/* MAIN PHASE ONE */
/* ============================================================================ */
export default function PhaseOne() {
  const containerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  // 🌸 Electric Bloom Trigger
  const [bloomActive, setBloomActive] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 30 });

  const gardenY = useTransform(smooth, [0, 1], [0, -120]);
  const cityY = useTransform(smooth, [0, 1], [0, 120]);
  const fade = useTransform(scrollYProgress, [0, 0.2, 0.9, 1], [0, 1, 1, 0.4]);

  /* Detect when PhaseOne becomes visible */
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );

    if (containerRef.current) obs.observe(containerRef.current);
    return () => obs.disconnect();
  }, []);

  /* Handle PhaseTwo navigation after bloom transition */
  const handleContinue = () => {
    setBloomActive(true);

    // After bloom ends → scroll to PhaseTwo
    setTimeout(() => {
      const phase2 = document.querySelector("#phase2");
      if (phase2) {
        phase2.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 2600); // match electric bloom duration
  };

  return (
    <ChapterWrapper id="phase1" data-chapter="phase1">
      {/* 🌸 ELECTRIC BLOOM OVERLAY */}
      <ElectricBloomTransition
        active={bloomActive}
        onComplete={() => setBloomActive(false)}
      />

      {/* MAIN WRAPPER */}
      <motion.div
        ref={containerRef}
        className="phase1-wrapper"
        style={{ opacity: fade }}
      >
        {/* SPLIT BACKGROUND */}
        <div className="phase1-bg">
          {/* LEFT: GARDEN */}
          <motion.div
            className="phase1-side phase1-side-garden"
            style={{ y: gardenY }}
          >
            <div className="phase1-garden-gradient" />

            <motion.div
              className="phase1-garden-glow"
              animate={{ scale: [1, 1.15, 1], opacity: [0.6, 0.8, 0.6] }}
              transition={{ duration: 8, repeat: Infinity }}
            />

            <motion.div
              className="phase1-garden-texture"
              animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }}
              transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
            />

            <GardenLeaves />
            <FloatingPhotos side="garden" />
          </motion.div>

          {/* RIGHT: CITY */}
          <motion.div
            className="phase1-side phase1-side-city"
            style={{ y: cityY }}
          >
            <div className="phase1-city-gradient" />

            <motion.div
              className="phase1-city-grid"
              animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }}
              transition={{ duration: 70, repeat: Infinity, ease: "linear" }}
            />

            <CityLights />

            <div className="phase1-city-silhouette">
              {[...Array(10)].map((_, i) => (
                <motion.div
                  key={i}
                  className="phase1-building"
                  style={{
                    left: `${i * 10 + 5}%`,
                    height: `${Math.random() * 120 + 80}px`
                  }}
                  initial={{ y: 60, opacity: 0 }}
                  animate={isVisible ? { y: 0, opacity: 1 } : {}}
                  transition={{
                    duration: 1.4,
                    delay: 1 + i * 0.08,
                    ease: [0.19, 1, 0.22, 1]
                  }}
                />
              ))}
            </div>

            <FloatingPhotos side="city" />
          </motion.div>
        </div>

        {/* CENTER DIVIDER */}
        <motion.div
          className="phase1-divider"
          initial={{ scaleY: 0, opacity: 0 }}
          animate={isVisible ? { scaleY: 1, opacity: 1 } : {}}
          transition={{ duration: 2, delay: 0.4 }}
        >
          <motion.div
            className="phase1-divider-orb"
            animate={{ y: ["0%", "100%", "0%"] }}
            transition={{ duration: 9, repeat: Infinity }}
          />
        </motion.div>

        {/* CONTENT */}
        <div className="phase1-content">
          <motion.p
            className="chapter-subheading"
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 0.8, y: 0 } : {}}
            transition={{ delay: 1.2 }}
          >
            The Time when I first saw you
          </motion.p>

          <motion.h2
            className="chapter-heading"
            initial={{ opacity: 0, y: 40 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.4 }}
          >
            We were the part of Two Different Worlds
          </motion.h2>

          <motion.div
            className="phase1-card"
            initial={{ opacity: 0, y: 40 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.6 }}
          >
            <p className="chapter-text">
              My world was always under the rock, I was never upto your standards, the moment I saw you on
              VC 2020, I was just hooked onto you, I could never stop looking at your pictures.
              I was basic, classic-gully boy, and just...well, in love, with you!
            </p>
            <p className="chapter-text">
              Your world - s relentless ambitious girl, living in higher societies - such high standards, 
              focused on her goals, maintained a class, no - you are a dream girl - a princess that everyone wants to
              be theirs...you were so far - so so so far, I mat cry just writing this...you liked another guy too :
            </p>
            <p className="chapter-text">
              Two worlds that should’ve never collided. I do not deserve you do I? I feel like god has given a beggar all 
              of the world's wealth..
            </p>
            <p className="chapter-text" style={{ marginBottom: 0 }}>
              <strong>Yet destiny stitched us together. I feel like...you are suffering but SOY mi amor
                I am so much in love with you!!!!!
              </strong>
            </p>
          </motion.div>

          <motion.p
            className="phase1-quote"
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 2 }}
          >
            And somehow, between my peace and your chaos,<br />
            <em>our stories slipped into the same sentence.</em>
          </motion.p>

          {/* 🌸 Continue Button (Triggers Electric Bloom) */}
          <motion.button
            className="phase1-next-btn"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.4 }}
            onClick={handleContinue}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
          >
            <span>Continue Our Journey</span>
            <motion.svg
              width="22"
              height="22"
              viewBox="0 0 20 20"
              fill="currentColor"
              animate={{ x: [0, 4, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              <path d="M10 3l7 7-7 7M3 10h14" stroke="currentColor" strokeWidth="2" />
            </motion.svg>
          </motion.button>
        </div>
      </motion.div>
    </ChapterWrapper>
  );
}
