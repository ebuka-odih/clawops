"use client";

import { motion } from "framer-motion";

export function GlowBackdrop() {
  return (
    <motion.div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      animate={{ opacity: [0.25, 0.4, 0.25] }}
      transition={{ duration: 10, ease: "easeInOut", repeat: Infinity }}
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(800px circle at 50% 30%, rgba(168,85,247,.35), transparent 60%), radial-gradient(700px circle at 20% 60%, rgba(99,102,241,.20), transparent 55%), radial-gradient(900px circle at 80% 55%, rgba(168,85,247,.18), transparent 60%)"
        }}
      />
      <div className="noise-overlay absolute inset-0" />
    </motion.div>
  );
}
