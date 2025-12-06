// src/components/transitions/NYCSkylineTransition.jsx
import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Cinematic NYC fly-through transition:
 * - active: when true, overlay plays and covers screen
 * - onDone: called near the end (trigger scroll to #phase5, etc.)
 */
export default function NYCSkylineTransition({ active, onDone }) {
  useEffect(() => {
    if (!active) return;
    // Call onDone near end of sequence (~7.5s total)
    const timer = setTimeout(() => {
      if (onDone) onDone();
    }, 7300);
    return () => clearTimeout(timer);
  }, [active, onDone]);

  // Simple arrays to map over for buildings / stars / streaks
  const farTowers = Array.from({ length: 8 });
  const midTowers = Array.from({ length: 7 });
  const nearTowers = Array.from({ length: 5 });

  const stars = Array.from({ length: 60 });
  const streaks = Array.from({ length: 16 });

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="nycTransition"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
        >
          {/* SKY + STARS */}
          <div className="nycSky">
            <div className="nycSkyGradient" />

            <div className="nycStarsLayer">
              {stars.map((_, i) => (
                <motion.div
                  key={`star-${i}`}
                  className="nycStar"
                  style={{
                    left: `${(i * 13.7) % 100}%`,
                    top: `${(i * 7.3) % 100}%`,
                    width: `${Math.random() * 2 + 1}px`,
                    height: `${Math.random() * 2 + 1}px`,
                  }}
                  animate={{
                    opacity: [0.3, 1, 0.4],
                    scale: [1, 1.4, 1],
                  }}
                  transition={{
                    duration: 3 + (i % 5) * 0.4,
                    repeat: Infinity,
                    repeatType: "mirror",
                  }}
                />
              ))}
            </div>

            {/* HORIZON GLOW */}
            <motion.div
              className="nycHorizonGlow"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.8, 0.6] }}
              transition={{ duration: 3, delay: 0.5 }}
            />

            {/* SPEED STREAKS (car lights / motion blur) */}
            <div className="nycSpeedLayer">
              {streaks.map((_, i) => (
                <motion.div
                  key={`streak-${i}`}
                  className="nycSpeedStreak"
                  style={{
                    left: `${(i * 9.7) % 100}%`,
                  }}
                  animate={{
                    y: ["110%", "-30%"],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 1.6 + (i % 4) * 0.3,
                    delay: (i % 5) * 0.2,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
              ))}
            </div>

            {/* FAR BUILDINGS LAYER */}
            <div className="nycBuildings nycBuildings--far">
              {farTowers.map((_, i) => (
                <motion.div
                  key={`far-${i}`}
                  className="nycTower nycTower--far"
                  style={{
                    left: `${i * 13}%`,
                    height: `${40 + (i % 4) * 10}vh`,
                  }}
                  initial={{ y: "20vh", opacity: 0 }}
                  animate={{
                    y: ["20vh", "10vh", "12vh"],
                    opacity: [0, 0.7, 0.7],
                    x: ["0vw", "-12vw"],
                  }}
                  transition={{
                    duration: 7,
                    delay: 0.6,
                    ease: [0.19, 1, 0.22, 1],
                  }}
                />
              ))}
            </div>

            {/* MID BUILDINGS LAYER */}
            <div className="nycBuildings nycBuildings--mid">
              {midTowers.map((_, i) => (
                <motion.div
                  key={`mid-${i}`}
                  className="nycTower nycTower--mid"
                  style={{
                    left: `${i * 14 - 10}%`,
                    height: `${55 + (i % 3) * 12}vh`,
                  }}
                  initial={{ y: "18vh", opacity: 0 }}
                  animate={{
                    y: ["18vh", "8vh", "10vh"],
                    opacity: [0, 0.9, 0.9],
                    x: ["10vw", "-10vw"],
                  }}
                  transition={{
                    duration: 7,
                    delay: 0.9,
                    ease: [0.19, 1, 0.22, 1],
                  }}
                />
              ))}
            </div>

            {/* NEAR BUILDINGS LAYER (giant close towers) */}
            <div className="nycBuildings nycBuildings--near">
              {nearTowers.map((_, i) => (
                <motion.div
                  key={`near-${i}`}
                  className="nycTower nycTower--near"
                  style={{
                    left: i % 2 === 0 ? "-8%" : "78%",
                    height: `${70 + i * 6}vh`,
                  }}
                  initial={{ y: "30vh", opacity: 0 }}
                  animate={{
                    y: ["30vh", "5vh"],
                    opacity: [0, 1],
                    x: i % 2 === 0 ? ["0vw", "12vw"] : ["0vw", "-12vw"],
                  }}
                  transition={{
                    duration: 6.5,
                    delay: 1.2 + i * 0.2,
                    ease: [0.19, 1, 0.22, 1],
                  }}
                />
              ))}
            </div>

            {/* EMPIRE-LIKE HERO TOWER */}
            <motion.div
              className="nycHero nycHero--empire"
              initial={{ scale: 0.6, y: "40vh", opacity: 0 }}
              animate={{
                opacity: [0, 0, 1, 1, 0.7],
                y: ["40vh", "25vh", "15vh", "20vh"],
                scale: [0.6, 0.9, 1, 0.95],
              }}
              transition={{
                duration: 6.5,
                delay: 1.4,
                ease: [0.19, 1, 0.22, 1],
              }}
            >
              <div className="nycHero-body" />
              <div className="nycHero-spire" />
            </motion.div>

            {/* LIBERTY-LIKE HERO SILHOUETTE */}
            <motion.div
              className="nycHero nycHero--liberty"
              initial={{ opacity: 0, x: "40vw", y: "32vh", scale: 0.7 }}
              animate={{
                opacity: [0, 0, 0.9, 0.7],
                x: ["40vw", "22vw", "18vw"],
                y: ["32vh", "29vh", "28vh"],
                scale: [0.7, 1, 0.95],
              }}
              transition={{
                duration: 5.5,
                delay: 2.2,
                ease: [0.19, 1, 0.22, 1],
              }}
            >
              <div className="nycHero-statue" />
              <div className="nycHero-torch" />
            </motion.div>

            {/* CAMERA SWAY / LENS FLARE FEEL */}
            <motion.div
              className="nycFlare nycFlare--top"
              animate={{
                opacity: [0, 0.4, 0.1, 0.3, 0],
                scale: [0.9, 1.1, 1],
              }}
              transition={{ duration: 7, delay: 1.2, ease: "easeInOut" }}
            />
            <motion.div
              className="nycFlare nycFlare--side"
              animate={{
                opacity: [0, 0.3, 0.6, 0],
                x: ["-10vw", "0vw", "10vw"],
              }}
              transition={{ duration: 6, delay: 2, ease: "easeInOut" }}
            />

            {/* PENTHOUSE WINDOW – appears later & zooms in */}
            <motion.div
              className="nycWindowFrame"
              initial={{ opacity: 0, scale: 0.4, y: "15vh" }}
              animate={{
                opacity: [0, 0, 1, 1, 1],
                scale: [0.4, 0.5, 0.8, 1.4, 2.2],
                y: ["15vh", "10vh", "5vh", "0vh", "0vh"],
              }}
              transition={{
                duration: 6,
                delay: 2.8,
                ease: [0.19, 1, 0.22, 1],
              }}
            >
              <div className="nycWindowGlass" />
              {/* Curtains opening slightly as we approach */}
              <motion.div
                className="nycCurtain nycCurtain--left"
                initial={{ x: "0%" }}
                animate={{ x: ["0%", "-60%"] }}
                transition={{
                  duration: 2.2,
                  delay: 3.4,
                  ease: [0.19, 1, 0.22, 1],
                }}
              />
              <motion.div
                className="nycCurtain nycCurtain--right"
                initial={{ x: "0%" }}
                animate={{ x: ["0%", "60%"] }}
                transition={{
                  duration: 2.2,
                  delay: 3.4,
                  ease: [0.19, 1, 0.22, 1],
                }}
              />
              <div className="nycWindowGlow" />
              <div className="nycWindowInteriorHint" />
            </motion.div>

            {/* FINAL WHITE/GOLD BLOOM THROUGH WINDOW */}
            <motion.div
              className="nycBloomOverlay"
              initial={{ opacity: 0 }}
              animate={{
                opacity: [0, 0, 0.9, 0],
              }}
              transition={{
                duration: 3,
                delay: 4.8,
                ease: "easeInOut",
              }}
            >
              <motion.div
                className="nycBloomCore"
                initial={{ scale: 0.3, opacity: 0 }}
                animate={{
                  scale: [0.3, 1.5, 3.5],
                  opacity: [0, 1, 0.3],
                }}
                transition={{
                  duration: 3,
                  delay: 4.8,
                  ease: [0.19, 1, 0.22, 1],
                }}
              />
              <motion.div
                className="nycBloomRing"
                initial={{ scale: 0.4, opacity: 0 }}
                animate={{
                  scale: [0.4, 2.5, 4],
                  opacity: [0, 0.9, 0],
                }}
                transition={{
                  duration: 3,
                  delay: 4.9,
                  ease: "easeOut",
                }}
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
