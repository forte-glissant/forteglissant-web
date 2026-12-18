import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  delay?: number;
  from?: "up" | "left" | "right" | "scale";
  className?: string;
};

export function Reveal({ children, delay = 0, from = "up", className }: Props) {
  const reduce = useReducedMotion();
  const initial = reduce
    ? { opacity: 1 }
    : {
        opacity: 0,
        y: from === "up" ? 40 : 0,
        x: from === "left" ? -48 : from === "right" ? 48 : 0,
        scale: from === "scale" ? 0.92 : 1,
      };
  return (
    <motion.div
      className={className}
      initial={initial}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
