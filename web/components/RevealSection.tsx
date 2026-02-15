"use client";

import { motion } from "framer-motion";
import { revealVariants } from "@/lib/motion";

type RevealSectionProps = {
  className?: string;
  children: React.ReactNode;
  id?: string;
};

export function RevealSection({ className, children, id }: RevealSectionProps) {
  return (
    <motion.section
      id={id}
      className={className}
      variants={revealVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
    >
      {children}
    </motion.section>
  );
}
