import { motion, useReducedMotion } from 'motion/react';
import { staggerContainerVariants } from './animationVariants';

export default function StaggerContainer({
  children,
  className = '',
  delay = 0.1,
  stagger = 0.12,
}) {
  const shouldReduceMotion = useReducedMotion();

  const variants = {
    ...staggerContainerVariants,
    visible: {
      transition: {
        delayChildren: delay,
        staggerChildren: stagger,
      },
    },
  };

  return (
    <motion.div
      className={className}
      variants={variants}
      initial={shouldReduceMotion ? false : 'hidden'}
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.15,
      }}
    >
      {children}
    </motion.div>
  );
}