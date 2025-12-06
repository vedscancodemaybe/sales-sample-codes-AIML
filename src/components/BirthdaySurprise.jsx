// src/components/BirthdaySurprise.jsx
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * BirthdaySurprise
 * Props:
 *  - isActive: boolean (whether to show the overlay)
 *  - onExit: function (called when user clicks "Back to Our Story")
 *  - herName: string
 */
const BirthdaySurprise = ({ isActive, onExit, herName = "Her Name" }) => {
  const [scene, setScene] = useState(0);

  // Prevent body scroll while active
  useEffect(() => {
    if (isActive) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      setScene(0);
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isActive]);

  // Scene sequencing
  useEffect(() => {
    if (!isActive) return;

    setScene(0);
    const timers = [];

    // Scene 0 -> 1 (wake up -> starfield + name)
    timers.push(setTimeout(() => setScene(1), 2200));

    // Scene 1 -> 2 (timeline)
    timers.push(setTimeout(() => setScene(2), 2200 + 4000));

    // Scene 2 -> 3 (Happy 21st)
    timers.push(setTimeout(() => setScene(3), 2200 + 4000 + 9000));

    // Scene 3 -> 4 (photo wall)
    timers.push(setTimeout(() => setScene(4), 2200 + 4000 + 9000 + 6000));

    // Scene 4 -> 5 (love note + exit)
    timers.push(setTimeout(() => setScene(5), 2200 + 4000 + 9000 + 6000 + 7000));

    return () => timers.forEach(clearTimeout);
  }, [isActive]);

  if (!isActive) return null;

  const timelinePhotos = [
    { age: 1, src: "/assets/birthday/age-1.jpg", caption: "Tiny you, zero idea how iconic you'd be." },
    { age: 3, src: "/assets/birthday/age-3.jpg", caption: "Chaos, cartoons, and messy hair." },
    { age: 6, src: "/assets/birthday/age-6.jpg", caption: "Little you vs big world, still winning." },
    { age: 10, src: "/assets/birthday/age-10.jpg", caption: "School, friends, and tiny victories." },
    { age: 13, src: "/assets/birthday/age-13.jpg", caption: "First chapters of you becoming you." },
    { age: 16, src: "/assets/birthday/age-16.jpg", caption: "Somewhere here you became the you I fell for." },
    { age: 18, src: "/assets/birthday/age-18.jpg", caption: "Almost grown, still soft, still magic." },
    { age: 21, src: "/assets/birthday/age-21.jpg", caption: "Level 21: main character fully unlocked." }
  ];

  const collagePhotos = [
    { src: "/assets/birthday/us-1.jpg", caption: "This one is permanently bookmarked in my brain." },
    { src: "/assets/birthday/us-2.jpg", caption: "You looked so stupidly happy here." },
    { src: "/assets/birthday/us-3.jpg", caption: "One of my favourite days with you." },
    { src: "/assets/birthday/us-4.jpg", caption: "Every version of you is my favourite." },
    { src: "/assets/birthday/us-5.jpg", caption: "We look like we own the universe here." },
  ];

  return (
    <AnimatePresence>
      <motion.div
        className="birthday-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* === Scene 0 – Wake-up / Curtain === */}
        <AnimatePresence>
          {scene === 0 && (
            <motion.div
              className="birthday-scene-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="birthday-dim-layer" />

              {/* Ripple ping */}
              <motion.div
                className="birthday-center-ripple"
                initial={{ scale: 0, opacity: 0.8 }}
                animate={{ scale: [0, 1.5, 3], opacity: [0.8, 0.4, 0] }}
                transition={{ duration: 1.6, ease: "easeOut" }}
              />

              {/* Curtains */}
              <motion.div
                className="birthday-curtain birthday-curtain-left"
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] }}
              />
              <motion.div
                className="birthday-curtain birthday-curtain-right"
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] }}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* === Common background (Scenes 1–5): Starfield === */}
        {scene >= 1 && (
          <div className="birthday-starfield">
            {/* Star gradient background */}
            <div className="birthday-starfield-gradient" />
            {/* Stars */}
            {[...Array(80)].map((_, i) => (
              <motion.div
                key={`star-${i}`}
                className="birthday-star"
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  opacity: 0.3 + Math.random() * 0.7
                }}
                animate={{
                  opacity: [0.2, 1, 0.3],
                  scale: [0.8, 1.1, 0.9]
                }}
                transition={{
                  duration: 4 + Math.random() * 4,
                  repeat: Infinity,
                  repeatType: "mirror"
                }}
              />
            ))}
            {/* Shooting stars */}
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={`shoot-${i}`}
                className="birthday-shooting-star"
                initial={{
                  x: `${-20 - i * 10}%`,
                  y: `${20 + i * 15}%`,
                  opacity: 0
                }}
                animate={{
                  x: ["-20%", "120%"],
                  opacity: [0, 1, 0]
                }}
                transition={{
                  duration: 3 + i,
                  repeat: Infinity,
                  delay: i * 2 + 1,
                  ease: "linear"
                }}
              />
            ))}
          </div>
        )}

        {/* === Scene 1 – Name & Tagline === */}
        <AnimatePresence>
          {scene === 1 && (
            <motion.div
              className="birthday-center-stage"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Halo */}
              <motion.div
                className="birthday-name-halo"
                animate={{
                  scale: [1, 1.08, 1],
                  opacity: [0.7, 0.9, 0.7]
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              <div className="birthday-name-block">
                <motion.p
                  className="birthday-name-label"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 0.7, y: 0 }}
                  transition={{ duration: 0.8 }}
                >
                  For the girl who grew up right in front of my eyes
                </motion.p>
                <motion.h2
                  className="birthday-name-title"
                  initial={{ opacity: 0, letterSpacing: "0.4em", filter: "blur(6px)" }}
                  animate={{ opacity: 1, letterSpacing: "0.08em", filter: "blur(0px)" }}
                  transition={{ duration: 1.6, ease: [0.19, 1, 0.22, 1] }}
                >
                  {herName}
                </motion.h2>
                <motion.p
                  className="birthday-name-sub"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 0.8, y: 0 }}
                  transition={{ duration: 0.9, delay: 0.6 }}
                >
                  A tiny timeline of your 21 years.
                </motion.p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* === Scene 2 – Timeline === */}
        <AnimatePresence>
          {scene === 2 && (
            <motion.div
              className="birthday-timeline-wrapper"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <motion.div
                className="birthday-timeline-line"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.4, ease: [0.19, 1, 0.22, 1] }}
              />
              <div className="birthday-timeline-items">
                {timelinePhotos.map((item, index) => {
                  const side = index % 2 === 0 ? "top" : "bottom";
                  return (
                    <motion.div
                      key={item.age}
                      className={`birthday-timeline-item birthday-timeline-item-${side}`}
                      initial={{ opacity: 0, y: side === "top" ? 40 : -40, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{
                        duration: 0.9,
                        delay: 0.4 + index * 0.4,
                        ease: [0.19, 1, 0.22, 1]
                      }}
                    >
                      <motion.div
                        className="birthday-timeline-dot"
                        animate={{
                          scale: [1, 1.3, 1],
                          boxShadow: [
                            "0 0 0 rgba(251,113,133,0.0)",
                            "0 0 20px rgba(251,113,133,0.8)",
                            "0 0 0 rgba(251,113,133,0.0)"
                          ]
                        }}
                        transition={{
                          duration: 2.5,
                          repeat: Infinity,
                          delay: index * 0.5
                        }}
                      />
                      <p className="birthday-timeline-age">Age {item.age}</p>
                      <div className="birthday-timeline-photo-card">
                        <div className="birthday-timeline-photo-inner">
                          <img
                            src={item.src}
                            alt={`Age ${item.age}`}
                            className="birthday-timeline-photo-img"
                            onError={(e) => { e.target.style.opacity = 0.2; }}
                          />
                        </div>
                        <p className="birthday-timeline-caption">{item.caption}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* === Scene 3 – Happy 21st Birthday Title === */}
        <AnimatePresence>
          {scene === 3 && (
            <motion.div
              className="birthday-main-title-wrapper"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              <motion.div
                className="birthday-main-halo"
                animate={{
                  rotate: [0, 10, -5, 0],
                  opacity: [0.8, 1, 0.8]
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              />

              <motion.h2
                className="birthday-main-title"
                initial={{ opacity: 0, strokeDashoffset: 100 }}
                animate={{ opacity: 1, strokeDashoffset: 0 }}
                transition={{ duration: 1.8, ease: [0.19, 1, 0.22, 1] }}
              >
                Happy 21st Birthday
              </motion.h2>
              <motion.p
                className="birthday-main-name"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.6 }}
              >
                {herName}
              </motion.p>
              <motion.p
                className="birthday-main-sub"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 0.8, y: 0 }}
                transition={{ duration: 1, delay: 1 }}
              >
                From baby photos to this moment, I’ve loved every version of you.
              </motion.p>

              {/* Confetti & petals */}
              {[...Array(35)].map((_, i) => (
                <motion.div
                  key={`conf-${i}`}
                  className="birthday-confetti"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${-10 - Math.random() * 20}%`
                  }}
                  animate={{
                    y: ["-10%", "120%"],
                    x: [0, Math.random() * 30 - 15],
                    rotate: [0, 360]
                  }}
                  transition={{
                    duration: 4 + Math.random() * 3,
                    repeat: Infinity,
                    delay: Math.random() * 2,
                    ease: "easeInOut"
                  }}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* === Scene 4 – Photo Wall Bloom (Us) === */}
        <AnimatePresence>
          {scene === 4 && (
            <motion.div
              className="birthday-collage-wrapper"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Camera flash */}
              <motion.div
                className="birthday-flash-layer"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.8, 0] }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />

              <motion.h3
                className="birthday-collage-title"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
              >
                All the versions of you I fell in love with.
              </motion.h3>

              <motion.div
                className="birthday-collage-grid"
                animate={{ x: ["-1%", "1%", "-1%"] }}
                transition={{
                  duration: 18,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                {collagePhotos.map((photo, i) => (
                  <motion.div
                    key={photo.src + i}
                    className={`birthday-collage-item birthday-collage-item-${(i % 5) + 1}`}
                    initial={{ opacity: 0, y: 25, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                      duration: 0.9,
                      delay: 0.3 + i * 0.15,
                      ease: [0.19, 1, 0.22, 1]
                    }}
                    whileHover={{ scale: 1.05, y: -10 }}
                  >
                    <div className="birthday-collage-photo-frame">
                      <img
                        src={photo.src}
                        alt={photo.caption}
                        className="birthday-collage-photo-img"
                        onError={(e) => { e.target.style.opacity = 0.2; }}
                      />
                      <div className="birthday-collage-caption">
                        {photo.caption}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {/* Floating hearts */}
              {[...Array(18)].map((_, i) => (
                <motion.div
                  key={`heart-${i}`}
                  className="birthday-floating-heart"
                  style={{
                    left: `${Math.random() * 100}%`,
                    bottom: "-5%"
                  }}
                  animate={{
                    y: ["0%", "120%"],
                    opacity: [0, 0.9, 0],
                    scale: [0.7, 1.1, 0.8]
                  }}
                  transition={{
                    duration: 8 + Math.random() * 5,
                    repeat: Infinity,
                    delay: Math.random() * 3,
                    ease: "easeInOut"
                  }}
                >
                  💗
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* === Scene 5 – Final Love Note + Exit === */}
        <AnimatePresence>
          {scene === 5 && (
            <motion.div
              className="birthday-love-note-wrapper"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
            >
              <motion.div
                className="birthday-love-note-card"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
              >
                <p className="birthday-love-note-text">
                  This is just 21 years in pictures.<br />
                  But I get to see you in all the days that don’t fit here too.<br />
                  And I’m so stupidly grateful that in all the versions of your life,<br />
                  <strong>there’s one where you chose me.</strong>
                </p>
                <motion.button
                  className="birthday-exit-btn"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => {
                    if (onExit) onExit();
                  }}
                >
                  Back to Our Story ↓
                </motion.button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </AnimatePresence>
  );
};

export default BirthdaySurprise;
