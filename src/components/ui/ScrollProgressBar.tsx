"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Thin progress bar pinned to the top of the viewport, fills as the user
 * scrolls down the page. Reuses the violet -> coral gradient already used
 * in the Hero headline and Process spine, so it reads as intentional
 * rather than a bolted-on widget.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-[60] h-[2.5px] origin-left bg-gradient-to-r from-violet to-coral"
      aria-hidden="true"
    />
  );
}
