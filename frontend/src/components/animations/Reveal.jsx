import { motion, useReducedMotion } from 'motion/react';

const directions = {
  up: { x: 0, y: 35 },
  down: { x: 0, y: -35 },
  left: { x: 35, y: 0 },
  right: { x: -35, y: 0 },
  none: { x: 0, y: 0 },
};

export default function Reveal({
  children,
  direction = 'up',
  variant = 'fade',
  delay = 0,
  duration = 0.7,
  className = '',
  once = true,
}) {
  const shouldReduceMotion = useReducedMotion();

  const initialState =
    variant === 'pop'
      ? { opacity: 0, scale: 0.92 }
      : {
          opacity: 0,
          ...directions[direction],
        };

  return (
    <motion.div
      className={className}
      initial={shouldReduceMotion ? false : initialState}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{
        once,
        amount: 0.2,
      }}
      transition={{
        duration: shouldReduceMotion ? 0 : duration,
        delay: shouldReduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}