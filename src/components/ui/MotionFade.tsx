import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface MotionFadeProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Reusable Framer Motion entrance wrapper for subtle, consistent motion.
 */
export function MotionFade({
  children,
  delay = 0,
  className = "",
}: MotionFadeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
