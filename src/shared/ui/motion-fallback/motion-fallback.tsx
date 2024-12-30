import { motion } from 'motion/react';
import { FC, ReactNode } from 'react';

interface MotionFallbackProps {
  children: ReactNode;
  className?: string;
}

/**
 * `MotionFallback` is a functional component that wraps its children with a motion.div
 * to provide a fade-in animation effect.
 *
 * @param {ReactNode} children - The content to be wrapped by the motion.div.
 * @param {string} [className] - Optional additional class names to apply to the motion.div.
 *
 * @returns {JSX.Element} A motion.div element with fade-in animation containing the children.
 */

export const MotionFallback: FC<MotionFallbackProps> = ({ children, className }) => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={className}>
    {children}
  </motion.div>
);
