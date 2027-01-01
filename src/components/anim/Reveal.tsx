import { motion, type Variants } from "framer-motion";
import { type ReactNode } from "react";

const variants: Record<string, Variants> = {
  up: { hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0 } },
  down: { hidden: { opacity: 0, y: -40 }, show: { opacity: 1, y: 0 } },
  left: { hidden: { opacity: 0, x: 50 }, show: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0, x: -50 }, show: { opacity: 1, x: 0 } },
  scale: { hidden: { opacity: 0, scale: 0.9 }, show: { opacity: 1, scale: 1 } },
  blur: { hidden: { opacity: 0, filter: "blur(12px)", y: 24 }, show: { opacity: 1, filter: "blur(0px)", y: 0 } },
};

interface RevealProps {
  children: ReactNode;
  variant?: keyof typeof variants;
  delay?: number;
  duration?: number;
  className?: string;
  once?: boolean;
  amount?: number;
}

export const Reveal = ({
  children,
  variant = "up",
  delay = 0,
  duration = 0.7,
  className,
  once = true,
  amount = 0.3,
}: RevealProps) => (
  <motion.div
    className={className}
    variants={variants[variant]}
    initial="hidden"
    whileInView="show"
    viewport={{ once, amount }}
    transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

interface StaggerProps {
  children: ReactNode;
  className?: string;
  gap?: number;
  delay?: number;
}

export const Stagger = ({ children, className, gap = 0.12, delay = 0 }: StaggerProps) => (
  <motion.div
    className={className}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, amount: 0.2 }}
    variants={{ show: { transition: { staggerChildren: gap, delayChildren: delay } } }}
  >
    {children}
  </motion.div>
);

export const StaggerItem = ({ children, className, variant = "up" }: { children: ReactNode; className?: string; variant?: keyof typeof variants }) => (
  <motion.div className={className} variants={variants[variant]} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
    {children}
  </motion.div>
);
