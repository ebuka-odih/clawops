export const revealVariants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export const cardHoverMotion = {
  whileHover: {
    y: -4,
    transition: { type: "spring", stiffness: 260, damping: 22 }
  }
};

export const wizardStepVariants = {
  enter: { opacity: 0, x: 40, scale: 0.98 },
  center: { opacity: 1, x: 0, scale: 1 },
  exit: { opacity: 0, x: -40, scale: 0.98 }
};
