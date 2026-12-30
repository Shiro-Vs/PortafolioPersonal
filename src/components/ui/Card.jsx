import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import styles from './Card.module.css';

export default function Card({ children, interactive = false, className = '', ...props }) {
  const reduced = useReducedMotion();
  const canAnimate = interactive && !reduced;

  return (
    <motion.div
      className={`${styles.card} ${interactive ? styles.interactive : ''} ${className}`}
      whileHover={canAnimate ? { y: -4, scale: 1.01 } : undefined}
      whileTap={canAnimate ? { scale: 0.985 } : undefined}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
