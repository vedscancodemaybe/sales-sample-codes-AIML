// src/components/shatter/FloatingPhotos.jsx
import React from "react";
import ShatterPhoto from "./ShatterPhoto.jsx";
import { motion } from "framer-motion";

/*
  Floating photo positions are handled per-side (garden vs city)
  and rendered using ShatterPhoto for interactive shattering.
*/

export default function FloatingPhotos({ side }) {
  const photos = side === "garden"
    ? [
        { src: "/assets/images/phase1-garden1.jpg", label: "Your Garden", note: "Where peace lives" },
        { src: "/assets/images/phase1-garden2.jpg", label: "Nature's Beauty", note: "Your sanctuary" },
        { src: "/assets/images/phase1-garden3.jpg", label: "Quiet Moments", note: "Your world" }
      ]
    : [
        { src: "/assets/images/phase1-city1.jpg", label: "My City", note: "Where dreams chase" },
        { src: "/assets/images/phase1-city2.jpg", label: "City Lights", note: "My chaos" },
        { src: "/assets/images/phase1-city3.jpg", label: "Concrete Jungle", note: "My world" }
      ];

  // positions for both sides
  const positions = side === "garden"
    ? [
        { x: "14%", y: "22%", rotate: -8 },
        { x: "18%", y: "55%", rotate: 6 },
        { x: "9%",  y: "72%", rotate: -11 },
      ]
    : [
        { x: "72%", y: "12%", rotate: 9 },
        { x: "68%", y: "48%", rotate: -7 },
        { x: "77%", y: "67%", rotate: 14 },
      ];

  return (
    <>
      {photos.map((photo, index) => (
        <motion.div
          key={`${side}-floating-${index}`}
          initial={{ opacity: 0, scale: 0, rotate: positions[index].rotate - 10 }}
          animate={{
            opacity: [0, 1, 1],
            scale: [0, 1.05, 1],
            rotate: positions[index].rotate,
            y: [0, -15, 0]
          }}
          transition={{
            duration: 2,
            delay: 2 + index * 0.3,
            ease: [0.19, 1, 0.22, 1],
            y: {
              duration: 4,
              delay: 3 + index * 0.3,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
          style={{
            position: "absolute",
            left: positions[index].x,
            top: positions[index].y,
            zIndex: 30,
            cursor: "pointer",
          }}
          whileHover={{ scale: 1.12, rotate: positions[index].rotate + 2 }}
        >
          <ShatterPhoto
            image={photo.src}
            label={photo.label}
            note={photo.note}
            size="medium"
          />
        </motion.div>
      ))}
    </>
  );
}
