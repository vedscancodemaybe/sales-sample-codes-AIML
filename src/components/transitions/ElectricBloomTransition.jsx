// src/components/transitions/ElectricBloomTransition.jsx
import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ElectricBloomTransition({ active, onComplete }) {
  // When animation ends after duration, call onComplete
  useEffect(() => {
    if (active) {
      const timeout = setTimeout(() => {
        onComplete && onComplete();
      }, 3000); // Total animation duration

      return () => clearTimeout(timeout);
    }
  }, [active, onComplete]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="ebloom-wrapper"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >

          {/* Fullscreen dark base */}
          <motion.div className="ebloom-darken"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.9 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          />

          {/* Pink Petal Burst */}
          {[...Array(45)].map((_, i) => {
            const size = Math.random() * 14 + 8;
            return (
              <motion.div
                key={`petal-${i}`}
                className="ebloom-petal"
                style={{
                  width: size,
                  height: size * 1.4,
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  rotate: Math.random() * 360,
                }}
                initial={{ scale: 0, opacity: 0 }}
                animate={{
                  scale: [0, 1.5, 1],
                  opacity: [0, 1, 0],
                  y: [0, Math.random() * -200 - 100],
                }}
                transition={{
                  duration: 2.2,
                  delay: Math.random() * 0.4,
                  ease: "easeOut",
                }}
              />
            );
          })}

          {/* Electric Crack */}
          <motion.div
            className="ebloom-crack"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 0.4,
              delay: 0.5,
              ease: [0.19, 1, 0.22, 1],
            }}
          />

          {/* Beam Flash */}
          <motion.div
            className="ebloom-beam"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{
              duration: 1.2,
              delay: 1.1,
              ease: "easeOut",
            }}
          />

          {/* Starwarp Pull */}
          <motion.div
            className="ebloom-warp"
            initial={{ scale: 1, opacity: 0 }}
            animate={{ scale: 3, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 1.6,
              delay: 1.4,
              ease: [0.19, 1, 0.22, 1],
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
