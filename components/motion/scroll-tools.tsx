
"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

import {
    motion,
    useMotionValue,
    useSpring,
    useReducedMotion,
} from "motion/react";

export default function ScrollTools() {
    const [visible, setVisible] = useState(false);

    const reducedMotion = useReducedMotion();

    const progress = useMotionValue(0);

    const smoothProgress = useSpring(progress, {
        stiffness: 180,
        damping: 28,
        mass: 0.4,
        restDelta: 0.0001,
    });

    useEffect(() => {
        let frame = 0;

        function updateScroll() {
            frame = 0;

            const scrollTop = window.scrollY;

            const scrollHeight =
                document.documentElement.scrollHeight -
                document.documentElement.clientHeight;

            const value =
                scrollHeight > 0
                    ? Math.min(
                        1,
                        Math.max(0, scrollTop / scrollHeight)
                    )
                    : 0;

            progress.set(value);

            setVisible(scrollTop > 300);
        }

        function scheduleUpdate() {
            if (frame) return;

            frame = requestAnimationFrame(updateScroll);
        }

        window.addEventListener(
            "scroll",
            scheduleUpdate,
            { passive: true }
        );

        window.addEventListener(
            "resize",
            scheduleUpdate
        );

        const resizeObserver =
            typeof ResizeObserver !== "undefined"
                ? new ResizeObserver(scheduleUpdate)
                : null;

        resizeObserver?.observe(document.body);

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

            cancelAnimationFrame(frame);
        };
    }, [progress]);

    function scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: reducedMotion ? "auto" : "smooth",
        });
    }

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
                title="Trở về đầu trang"
                tabIndex={visible ? 0 : -1}
                aria-hidden={!visible}
                onClick={scrollToTop}
            >
                <ArrowUp size={21} />
            </button>
        </>
    );
}
