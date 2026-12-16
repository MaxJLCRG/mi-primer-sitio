"use client";

import { motion } from "motion/react";

export default function RevealFooter({ children }) {
    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{
                once: true,
                amount: 0.05,
            }}
            variants={{
                hidden: {
                    opacity: 0,
                    y: 30,
                },
                visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                        duration: 1,
                        ease: [0.22, 1, 0.36, 1],
                    },
                },
            }}
        >
            {children}
        </motion.div>
    );
}
