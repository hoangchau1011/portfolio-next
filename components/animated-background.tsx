
"use client";

import { useEffect, useRef } from "react";

export default function AnimatedBackground() {
    const backgroundRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const background = backgroundRef.current;

        if (!background) return;

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        let frame = 0;

        function handlePointerMove(event: PointerEvent) {
            if (
                reducedMotion.matches ||
                event.pointerType !== "mouse"
            ) {
                return;
            }

            cancelAnimationFrame(frame);

            frame = requestAnimationFrame(() => {
                background?.style.setProperty(
                    "--mouse-x",
                    `${event.clientX}px`
                );

                background?.style.setProperty(
                    "--mouse-y",
                    `${event.clientY}px`
                );
            });
        }

        window.addEventListener(
            "pointermove",
            handlePointerMove,
            { passive: true }
        );

        return () => {
            cancelAnimationFrame(frame);

            window.removeEventListener(
                "pointermove",
                handlePointerMove
            );
        };
    }, []);

    return (
        <div
            ref={backgroundRef}
            className="animated-background"
            aria-hidden="true"
        >
            <div className="aurora-orb aurora-one" />
            <div className="aurora-orb aurora-two" />
            <div className="aurora-orb aurora-three" />
            <div className="aurora-orb aurora-four" />

            <div className="background-grid" />

            <div className="mouse-spotlight" />
        </div>
    );
}
