import type { Variants } from 'framer-motion';

export const slideVariants: Variants = {
    hidden: { opacity: 0, y: 28, scale: 0.985 },
    show: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            duration: 0.55,
            ease: [0.22, 1, 0.36, 1],
            staggerChildren: 0.075,
            delayChildren: 0.04,
        }
    },
    exit: {
        opacity: 0,
        y: -18,
        scale: 1.01,
        transition: {
            duration: 0.24,
            ease: 'easeIn'
        }
    }
};

export const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.08,
        }
    }
};

export const itemVariants: Variants = {
    hidden: { opacity: 0, y: 24, filter: 'blur(10px)' },
    show: {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        transition: {
            duration: 0.42,
            ease: [0.25, 0.8, 0.25, 1]
        }
    }
};
