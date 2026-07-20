"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const PHOTOS = [
  { src: "/photos/photo1.jpg", caption: "Us, always" },
  { src: "/photos/photo2.jpg", caption: "That day" },
  { src: "/photos/photo3.jpg", caption: "My favorite smile" },
  { src: "/photos/photo4.jpg", caption: "Still my favorite person" },
  { src: "/photos/photo5.jpg", caption: "Here's to more of these" },
];

const ROTATIONS = [-6, 4, -3, 5, -4];

export default function PolaroidGallery() {
  const [order, setOrder] = useState(PHOTOS.map((_, i) => i));

  function sendToBack(dir) {
    setOrder((prev) => {
      const next = [...prev];
      const first = next.shift();
      next.push(first);
      return next;
    });
  }

  return (
    <div className="gallery-wrap">
      <p className="gallery-eyebrow">Some Sweet Moments</p>
      <p className="gallery-hint">(swipe the cards)</p>

      <div className="stack">
        <AnimatePresence initial={false}>
          {order
            .map((idx, pos) => ({ idx, pos }))
            .filter(({ pos }) => pos < 3)
            .reverse()
            .map(({ idx, pos }) => {
              const photo = PHOTOS[idx];
              const isTop = pos === 0;
              const baseRotate = ROTATIONS[idx % ROTATIONS.length];
              return (
                <motion.div
                  key={idx}
                  className="polaroid"
                  style={{ zIndex: 10 - pos }}
                  initial={false}
                  animate={{
                    scale: 1 - pos * 0.045,
                    y: pos * 14,
                    rotate: isTop ? baseRotate : baseRotate * 0.6,
                    opacity: 1,
                  }}
                  exit={{
                    x: 340,
                    opacity: 0,
                    rotate: 30,
                    transition: { duration: 0.35 },
                  }}
                  transition={{ type: "spring", stiffness: 260, damping: 24 }}
                  drag={isTop ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.6}
                  onDragEnd={(_, info) => {
                    if (Math.abs(info.offset.x) > 90) {
                      sendToBack(info.offset.x > 0 ? 1 : -1);
                    }
                  }}
                  whileTap={{ cursor: "grabbing" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={photo.src} alt={photo.caption} draggable={false} />
                  <p>{photo.caption}</p>
                </motion.div>
              );
            })}
        </AnimatePresence>
      </div>
    </div>
  );
}
