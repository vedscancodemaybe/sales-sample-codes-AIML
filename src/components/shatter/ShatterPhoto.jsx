// src/components/shatter/ShatterPhoto.jsx
import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./shatter-photo.css";

/* ============================================================================
   SHATTER PHOTO – 5 Fragment Interactive Engine
   ============================================================================ */

export default function ShatterPhoto({ src, label, note, size = 180 }) {
  const [shattered, setShattered] = useState(false);
  const containerRef = useRef(null);

  const fragments = [
    { id: 0, x: -40, y: -40, r: -12 },
    { id: 1, x: 40, y: -30, r: 8 },
    { id: 2, x: -50, y: 30, r: 15 },
    { id: 3, x: 45, y: 40, r: -18 },
    { id: 4, x: 0, y: 55, r: 6 },
  ];

  const toggleShatter = () => {
    setShattered(!shattered);
  };

  return (
    <div
      className="shatter-container"
      style={{ width: size, height: size + 60 }}
      ref={containerRef}
      onClick={toggleShatter}
    >
      {!shattered && (
        <motion.div
          className="shatter-photo-frame"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <img src={src} alt={label} className="shatter-photo-img" />
          <div className="shatter-caption">
            <span className="shatter-label">{label}</span>
            <span className="shatter-note">{note}</span>
          </div>
        </motion.div>
      )}

      <AnimatePresence>
        {shattered &&
          fragments.map((frag) => (
            <motion.div
              key={frag.id}
              className="shatter-fragment"
              initial={{
                opacity: 0,
                x: 0,
                y: 0,
                rotate: 0,
              }}
              animate={{
                opacity: 1,
                x: frag.x,
                y: frag.y,
                rotate: frag.r,
              }}
              exit={{
                opacity: 0,
                x: 0,
                y: 0,
                rotate: 0,
              }}
              transition={{
                duration: 1.2,
                ease: [0.19, 1, 0.22, 1],
              }}
            >
              <img src={src} alt="" className="shatter-fragment-img" />
            </motion.div>
          ))}
      </AnimatePresence>
    </div>
  );
}
