
"use client";

import type { ReactNode } from "react";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const revealSelector = [
    ".portfolio-card",
    ".studio-about-card",
    ".studio-skill-card",
    ".studio-project-card",
    ".studio-contact-card",
    ".studio-github-card[href]",
    ".studio-about-cta",
    ".studio-message",
    "[data-reveal]",
].join(",");

export default function PageEffects({
    children,
}: {
    children: ReactNode;
}) {
    const pathname = usePathname();
    const rootRef = useRef<HTMLDivElement>(null);
    const previousPath = useRef(pathname);

    useEffect(() => {
        const root = rootRef.current;

        if (!root) return;

        const changed = previousPath.current !== pathname;

        previousPath.current = pathname;

        if (!changed) return;

        if (
            window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches
        ) return;

        const animation = root.animate(
            [
                {
                    opacity: 0.35,
                    translate: "0 10px",
                },
                {
                    opacity: 1,
                    translate: "0 0",
                },
            ],
            {
                duration: 420,
                easing: "cubic-bezier(0.2, 0.7, 0.3, 1)",
            }
        );

        return () => animation.cancel();
    }, [pathname]);

    useEffect(() => {
        const root = rootRef.current;

        if (!root) return;

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        if (
            reducedMotion.matches ||
            !("IntersectionObserver" in window)
        ) return;

        const seen = new WeakSet<Element>();
        const animations = new Set<Animation>();

        const observer = new IntersectionObserver(
            (entries) => {
                let index = 0;

                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;

                    observer.unobserve(entry.target);

                    if (
                        reducedMotion.matches ||
                        !entry.target.isConnected ||
                        entry.target.contains(document.activeElement)
                    ) return;

                    const animation = entry.target.animate(
                        [
                            {
                                opacity: 0.2,
                                translate: "0 24px",
                            },
                            {
                                opacity: 1,
                                translate: "0 0",
                            },
                        ],
                        {
                            duration: 600,
                            delay: Math.min(index++, 3) * 80,
                            easing: "cubic-bezier(0.2, 0.7, 0.3, 1)",
                            fill: "backwards",
                        }
                    );

                    animations.add(animation);

                    animation.onfinish = () => {
                        animations.delete(animation);
                    };

                    animation.oncancel = () => {
                        animations.delete(animation);
                    };
                });
            },
            {
                threshold: 0,
            }
        );

        function scan() {
            root?.querySelectorAll(revealSelector)
                .forEach((element) => {
                    if (seen.has(element)) return;

                    seen.add(element);

                    if (
                        element.getBoundingClientRect().top >=
                        window.innerHeight
                    ) {
                        observer.observe(element);
                    }
                });
        }

        function handleMotionChange() {
            if (reducedMotion.matches) {
                observer.disconnect();

                animations.forEach((animation) => {
                    animation.cancel();
                });
            }
        }

        scan();

        const mutationObserver = new MutationObserver(scan);

        mutationObserver.observe(root, {
            childList: true,
            subtree: true,
        });

        reducedMotion.addEventListener(
            "change",
            handleMotionChange
        );

        return () => {
            observer.disconnect();
            mutationObserver.disconnect();

            animations.forEach((animation) => {
                animation.cancel();
            });

            reducedMotion.removeEventListener(
                "change",
                handleMotionChange
            );
        };
    }, [pathname]);

    return (
        <div
            ref={rootRef}
            className="candy-page-content flex-1"
        >
            {children}
        </div>
    );
}
