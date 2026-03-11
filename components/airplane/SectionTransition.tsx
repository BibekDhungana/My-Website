"use client";
import React, { ReactNode } from "react";
import { motion } from "framer-motion";

interface SectionTransitionProps {
  children: ReactNode;
  delay?: number;
}

const SectionTransition = ({ children, delay = 0 }: SectionTransitionProps) => (
  <motion.div
    initial={{ opacity: 0, y: 60 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{
      duration: 0.7,
      delay,
      ease: [0.16, 1, 0.3, 1],
    }}
  >
    {children}
  </motion.div>
);

export default SectionTransition;
