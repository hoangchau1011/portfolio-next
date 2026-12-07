
"use client";

import type { ReactNode, PointerEvent } from "react";
import {
    motion,
    useSpring,
    useReducedMotion,
} from "motion/react";

type MagneticButtonProps = {
    children: ReactNode;
    strength?: number;
};

export default function MagneticButton({
    children,
    strength = 0.5,
}: MagneticButtonProps) {
    const reducedMotion = useReducedMotion();

    const x = useSpring(0, {
        stiffness: 250,
        damping: 15,
        mass: 0.5,
    });

    const y = useSpring(0, {
        stiffness: 250,
        damping: 15,
        mass: 0.5,
    });

    function handleMove(
        event: PointerEvent<HTMLSpanElement>
    ) {
        if (
            reducedMotion ||
            event.pointerType !== "mouse"
        ) return;

        const rect =
            event.currentTarget.getBoundingClientRect();

        const distanceX =
            event.clientX - rect.left - rect.width / 2;

        const distanceY =
            event.clientY - rect.top - rect.height / 2;

        x.set(
            Math.max(-30, Math.min(30, distanceX * strength))
        );

        y.set(
            Math.max(-22, Math.min(22, distanceY * strength))
        );
    }

    function reset() {
        x.set(0);
        y.set(0);
    }

    return (
        <span
            className="candy-magnetic"
            style={{
                display: "inline-flex",
                position: "relative",
                padding: "12px",
                margin: "-12px",
            }}
            onPointerMove={handleMove}
            onPointerLeave={reset}
            onPointerCancel={reset}
            onBlur={reset}
        >
            <motion.span
                className="candy-magnetic-inner"
                style={{
                    display: "inline-flex",
                    x: reducedMotion ? 0 : x,
                    y: reducedMotion ? 0 : y,
                }}
                whileTap={
                    reducedMotion
                        ? undefined
                        : { scale: 0.94 }
                }
            >
                {children}
            </motion.span>
        </span>
    );
}
