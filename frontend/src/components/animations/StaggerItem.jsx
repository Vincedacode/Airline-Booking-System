import { motion, useReducedMotion } from 'motion/react';
import { staggerItemVariants } from './animationVariants';

export default function StaggerItem({
  children,
  className = '',
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      variants={staggerItemVariants}
      initial={shouldReduceMotion ? false : 'hidden'}
    >
      {children}
    </motion.div>
  );
}