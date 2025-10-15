import { Variants } from 'framer-motion';

export const durations = { fast: 0.15, normal: 0.2, slow: 0.3, modal: 0.5 };

export const easing = {
    easeOut: [0, 0, 0.2, 1] as const,
    easeIn: [0.4, 0, 1, 1] as const,
    easeInOut: [0.4, 0, 0.2, 1] as const,
    bounce: [0.68, -0.55, 0.265, 1.55] as const,
};

export const variants = {
    cardEnter: {
        hidden: { opacity: 0, y: 12 },
        visible: { 
            opacity: 1, 
            y: 0, 
            transition: { 
                duration: durations.normal, 
                ease: easing.easeOut 
            } 
        },
    },
    list: {
        visible: { 
            transition: { 
                staggerChildren: 0.06 
            } 
        },
    },
    listItem: {
        hidden: { opacity: 0, y: 8 },
        visible: { 
            opacity: 1, 
            y: 0, 
            transition: { 
                duration: durations.fast 
            } 
        },
    },
    fadeInUp: {
        hidden: { opacity: 0, y: 10 },
        visible: { opacity: 1, y: 0, transition: { duration: durations.normal } },
    },
};
