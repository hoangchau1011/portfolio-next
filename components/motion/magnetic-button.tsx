
"use client";

import type {
    PointerEvent,
    ReactNode,
} from "react";

import {
    motion,
    useMotionValue,
    useSpring,
    useReducedMotion,
} from "motion/react";

type Props = {
    children: ReactNode;
    strength?: number;
    className?: string;
};

export default function MagneticButton({
    children,
    strength = 0.35,
    className = "",
}: Props) {
    const reducedMotion = useReducedMotion();

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const springX = useSpring(x, {
        stiffness: 260,
        damping: 22,
        mass: 0.5,
    });

    const springY = useSpring(y, {
        stiffness: 260,
        damping: 22,
        mass: 0.5,
    });

    function reset() {
        x.set(0);
        y.set(0);
    }

    function handlePointerMove(
        event: PointerEvent<HTMLSpanElement>
    ) {
        if (
            reducedMotion ||
            event.pointerType !== "mouse"
        ) {
            reset();
            return;
        }

        const bounds =
            event.currentTarget.getBoundingClientRect();

        const offsetX =
            event.clientX -
            bounds.left -
            bounds.width / 2;

        const offsetY =
            event.clientY -
            bounds.top -
            bounds.height / 2;

        x.set(
            Math.max(
                -24,
                Math.min(24, offsetX * strength)
            )
        );

        y.set(
            Math.max(
                -16,
                Math.min(16, offsetY * strength)
            )
        );
    }

    return (
        <span
            className={className}
            style={{
                display: "inline-flex",
                padding: 8,
                margin: -8,
            }}
            onPointerMove={handlePointerMove}
            onPointerLeave={reset}
            onPointerCancel={reset}
            onBlur={reset}
        >
            <motion.span
                style={{
                    display: "inline-flex",
                    x: reducedMotion ? 0 : springX,
                    y: reducedMotion ? 0 : springY,
                }}
            >
                {children}
            </motion.span>
        </span>
    );
}
