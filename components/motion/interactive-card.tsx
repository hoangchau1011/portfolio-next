
"use client";

import type {
    ReactNode,
    PointerEvent,
} from "react";

import {
    motion,
    useSpring,
    useMotionValue,
    useMotionTemplate,
    useReducedMotion,
} from "motion/react";

type InteractiveCardProps = {
    children: ReactNode;
    className?: string;
    candy?: string;
    tone?: string;
    href?: string;
    tilt?: number;
};

const springConfig = {
    stiffness: 180,
    damping: 22,
    mass: 0.6,
};

export default function InteractiveCard({
    children,
    className = "",
    candy,
    tone,
    href,
    tilt = 6,
}: InteractiveCardProps) {
    const reducedMotion = useReducedMotion();

    const rotateX = useSpring(0, springConfig);
    const rotateY = useSpring(0, springConfig);
    const lift = useSpring(0, springConfig);

    const mouseX = useMotionValue(50);
    const mouseY = useMotionValue(50);

    const lightOpacity = useSpring(0, {
        stiffness: 160,
        damping: 24,
    });

    const spotlight = useMotionTemplate`
    radial-gradient(
      300px circle at ${mouseX}% ${mouseY}%,
      var(--candy-spotlight-color),
      transparent 75%
    )
  `;

    function handlePointerMove(
        event: PointerEvent<HTMLElement>
    ) {
        if (
            reducedMotion ||
            event.pointerType !== "mouse"
        ) {
            return;
        }

        const rect =
            event.currentTarget.getBoundingClientRect();

        const x = Math.min(
            1,
            Math.max(
                0,
                (event.clientX - rect.left) / rect.width
            )
        );

        const y = Math.min(
            1,
            Math.max(
                0,
                (event.clientY - rect.top) / rect.height
            )
        );

        rotateX.set((0.5 - y) * tilt * 2);
        rotateY.set((x - 0.5) * tilt * 2);

        mouseX.set(x * 100);
        mouseY.set(y * 100);

        lift.set(-5);
        lightOpacity.set(1);
    }

    function resetPosition() {
        rotateX.set(0);
        rotateY.set(0);
        lift.set(0);
        lightOpacity.set(0);
    }

    const cardProps = {
        className: `candy-interactive-card ${className}`,
        "data-candy": candy,
        "data-tone": tone,

        onPointerMove: handlePointerMove,
        onPointerLeave: resetPosition,
        onPointerCancel: resetPosition,

        style: {
            transformPerspective: 1000,
            rotateX: reducedMotion ? 0 : rotateX,
            rotateY: reducedMotion ? 0 : rotateY,
            y: reducedMotion ? 0 : lift,
        },
    };

    const content = (
        <>
            {children}

            <motion.span
                aria-hidden="true"
                className="candy-card-spotlight"
                style={{
                    background: spotlight,
                    opacity: reducedMotion
                        ? 0
                        : lightOpacity,
                }}
            />
        </>
    );

    if (href) {
        return (
            <motion.a
                {...cardProps}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
            >
                {content}
            </motion.a>
        );
    }

    return (
        <motion.article {...cardProps}>
            {content}
        </motion.article>
    );
}
