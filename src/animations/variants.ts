// Framer Motion Variants

export const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (custom = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1], // Custom cubic-bezier
      delay: custom * 0.1,
    },
  }),
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export const textReveal = {
  hidden: { y: '100%' },
  visible: {
    y: '0%',
    transition: {
      duration: 0.8,
      ease: [0.6, 0.01, -0.05, 0.95], // Premium ease
    },
  },
};
