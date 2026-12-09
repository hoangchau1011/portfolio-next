
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import CommandPalette from "@/components/command-palette";
import { ThemeToggle } from "@/components/theme-toggle";
import ColorIntensity from "@/components/color-intensity";

const navLinks = [
    { href: "/", label: "Trang chủ" },
    { href: "/about", label: "Giới thiệu" },
    { href: "/skills", label: "Kỹ năng" },
    { href: "/projects", label: "Dự án" },
    { href: "/projects#github", label: "GitHub" },
    { href: "/contact", label: "Liên hệ" },
];

export default function SiteHeader() {
    const pathname = usePathname();
    const [menuOpen, setMenuOpen] = useState(false);

    const headerRef = useRef<HTMLElement>(null);
    const menuButtonRef = useRef<HTMLButtonElement>(null);

    function isActive(href: string) {
        if (href.includes("#")) {
            return false;
        }

        if (href === "/") {
            return pathname === "/";
        }

        return (
            pathname === href ||
            pathname.startsWith(`${href}/`)
        );
    }

    useEffect(() => {
        if (!menuOpen) return;

        function handleOutside(event: PointerEvent) {
            if (
                !headerRef.current?.contains(event.target as Node)
            ) {
                setMenuOpen(false);
            }
        }

        function handleEscape(event: KeyboardEvent) {
            if (event.key === "Escape") {
                setMenuOpen(false);
                menuButtonRef.current?.focus();
            }
        }

        document.addEventListener(
            "pointerdown",
            handleOutside
        );

        document.addEventListener(
            "keydown",
            handleEscape
        );

        return () => {
            document.removeEventListener(
                "pointerdown",
                handleOutside
            );

            document.removeEventListener(
                "keydown",
                handleEscape
            );
        };
    }, [menuOpen]);

    return (
        <header
            ref={headerRef}
            className="floating-header"
        >
            <div className="floating-header-inner">

                <Link
                    href="/"
                    className="floating-brand portfolio-title"
                    onClick={() => setMenuOpen(false)}
                >
                    Portfolio<span>.</span>
                </Link>

                <button
                    ref={menuButtonRef}
                    type="button"
                    className="floating-menu-button"
                    aria-label={
                        menuOpen ? "Đóng menu" : "Mở menu"
                    }
                    aria-expanded={menuOpen}
                    aria-controls="floating-navigation"
                    onClick={() =>
                        setMenuOpen((previous) => !previous)
                    }
                >
                    {menuOpen ? (
                        <X size={21} />
                    ) : (
                        <Menu size={21} />
                    )}
                </button>

                <nav
                    id="floating-navigation"
                    aria-label="Điều hướng chính"
                    className={`floating-navigation ${menuOpen ? "is-open" : ""
                        }`}
                >
                    {navLinks.map((item) => {
                        const active = isActive(item.href);

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setMenuOpen(false)}
                                aria-current={
                                    active ? "page" : undefined
                                }
                                className={`floating-nav-link ${active ? "is-active" : ""
                                    }`}
                            >
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>

                <div className="floating-header-controls">
                    <CommandPalette />
                    <ThemeToggle />
                    <ColorIntensity />
                </div>

            </div>
        </header>
    );
}
