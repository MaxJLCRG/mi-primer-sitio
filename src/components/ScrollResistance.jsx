
"use client";

import { useEffect } from "react";
import { motion, useMotionValue, animate } from "motion/react";

export default function ScrollResistance({ children }) {
    const offsetY = useMotionValue(0);

    useEffect(() => {
        let animation;
        let touchStartY = 0;
        let touchStartScroll = 0;

        const applyResistance = (direction) => {
            if (animation) animation.stop();

            animation = animate(offsetY, direction * 5, {
                type: "spring",
                stiffness: 220,
                damping: 14,
                onComplete: () => {
                    animation = animate(offsetY, 0, {
                        type: "spring",
                        stiffness: 220,
                        damping: 18,
                    });
                },
            });
        };

        // DESKTOP: rueda del mouse
        const handleWheel = (event) => {
            const maxScroll =
                document.documentElement.scrollHeight - window.innerHeight;

            const atTop = window.scrollY <= 0;
            const atBottom = window.scrollY >= maxScroll - 1;

            if (atTop && event.deltaY < 0) {
                applyResistance(1);
            }

            if (atBottom && event.deltaY > 0) {
                applyResistance(-1);
            }
        };

        // MOBILE: inicio del gesto táctil
        const handleTouchStart = (event) => {
            touchStartY = event.touches[0].clientY;
            touchStartScroll = window.scrollY;
        };

        // MOBILE: final del gesto táctil
        const handleTouchEnd = (event) => {
            const touchEndY = event.changedTouches[0].clientY;
            const difference = touchEndY - touchStartY;

            const maxScroll =
                document.documentElement.scrollHeight - window.innerHeight;

            const startedAtTop = touchStartScroll <= 0;
            const startedAtBottom =
                touchStartScroll >= maxScroll - 1;

            if (startedAtTop && difference > 15) {
                applyResistance(1);
            }

            if (startedAtBottom && difference < -15) {
                applyResistance(-1);
            }
        };

        window.addEventListener("wheel", handleWheel, {
            passive: true,
        });

        window.addEventListener("touchstart", handleTouchStart, {
            passive: true,
        });

        window.addEventListener("touchend", handleTouchEnd, {
            passive: true,
        });

        return () => {
            window.removeEventListener("wheel", handleWheel);
            window.removeEventListener("touchstart", handleTouchStart);
            window.removeEventListener("touchend", handleTouchEnd);

            if (animation) animation.stop();
        };
    }, [offsetY]);

    return (
        <motion.div style={{ y: offsetY }}>
            {children}
        </motion.div>
    );
}
