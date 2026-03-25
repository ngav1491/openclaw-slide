import { motion } from 'framer-motion';
import { containerVariants, itemVariants } from '../lib/animations';

export const AnimatedContainer = ({ children, className = '' }: { children: React.ReactNode, className?: string }) => (
    <motion.div variants={containerVariants} initial="hidden" animate="show" exit="exit" className={className}>
        {children}
    </motion.div>
);

export const AnimatedItem = ({ children, className = '' }: { children: React.ReactNode, className?: string }) => (
    <motion.div variants={itemVariants} className={className}>
        {children}
    </motion.div>
);

export const AnimatedText = ({ text, as: Component = 'h1', className = '' }: { text: string, as?: any, className?: string }) => {
    return (
        <AnimatedItem className={className}>
            <Component>{text}</Component>
        </AnimatedItem>
    );
};
