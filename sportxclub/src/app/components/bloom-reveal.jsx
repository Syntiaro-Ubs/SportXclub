import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { useRef } from "react";

export function BloomReveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 40%"], // Trigger animation between element entering bottom of screen and reaching 40% from top
  });

  // Adding spring for smooth, continuous motion that reverses without jumps
  const smoothProgress = useSpring(scrollYProgress, {
    damping: 30,
    stiffness: 100,
    mass: 0.5,
  });

  const y = useTransform(smoothProgress, [0, 1], [60, 0]);
  const opacity = useTransform(smoothProgress, [0, 1], [0, 1]);
  const scale = useTransform(smoothProgress, [0, 1], [0.85, 1]);
  const filter = useTransform(smoothProgress, [0, 1], ["blur(12px)", "blur(0px)"]);

  return (
    <div ref={ref} className={`relative ${className}`}>
      <motion.div
        style={{
          y,
          opacity,
          scale,
          filter,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
