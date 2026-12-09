
"use client";

import { useEffect, useRef, useState } from "react";

import { ArrowUp } from "lucide-react";

import {
    motion,
    useMotionValue,
    useSpring,
    useReducedMotion,
} from "motion/react";

export default function ScrollTools() {
    const [visible, setVisible] = useState(false);

    const lastVisible = useRef(false);
    const progress = useMotionValue(0);

    const reducedMotion = useReducedMotion();

    const smoothProgress = useSpring(progress, {
        stiffness: 260,
        damping: 30,
        mass: 0.5,
        restDelta: 0.0001,
    });

    useEffect(() => {
        let frame = 0;

        function update() {
            frame = 0;

            const scrollTop = window.scrollY;

            const maxScroll =
                document.documentElement.scrollHeight -
                document.documentElement.clientHeight;

            const value =
                maxScroll > 0
                    ? Math.max(
                        0,
                        Math.min(1, scrollTop / maxScroll)
                    )
                    : 0;

            progress.set(value);

            const nextVisible = scrollTop > 300;

            if (lastVisible.current !== nextVisible) {
                lastVisible.current = nextVisible;
                setVisible(nextVisible);
            }
        }

        function scheduleUpdate() {
            if (!frame) {
                frame = requestAnimationFrame(update);
            }
        }

        const resizeObserver =
            typeof ResizeObserver !== "undefined"
                ? new ResizeObserver(scheduleUpdate)
                : null;

        resizeObserver?.observe(document.body);

        window.addEventListener(
            "scroll",
            scheduleUpdate,
            { passive: true }
        );

        window.addEventListener(
            "resize",
            scheduleUpdate
        );

        scheduleUpdate();

        return () => {
            window.removeEventListener(
                "scroll",
                scheduleUpdate
            );

            window.removeEventListener(
                "resize",
                scheduleUpdate
            );

            resizeObserver?.disconnect();

            if (frame) {
                cancelAnimationFrame(frame);
            }
        };
    }, [progress]);

    return (
        <>
            <div
                className="candy-scroll-progress"
                aria-hidden="true"
            >
                <motion.div
                    className="candy-scroll-progress-fill"
                    style={{
                        scaleX: reducedMotion
                            ? progress
                            : smoothProgress,
                    }}
                />
            </div>

            <button
                type="button"
                className={`candy-back-top ${visible ? "is-visible" : ""
                    }`}
                aria-label="Trở về đầu trang"
                aria-hidden={!visible}
                tabIndex={visible ? 0 : -1}
                onClick={() =>
                    window.scrollTo({
                        top: 0,
                        behavior: reducedMotion
                            ? "auto"
                            : "smooth",
                    })
                }
            >
                <ArrowUp size={21} />
            </button>
        </>
    );
}
