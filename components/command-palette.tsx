
"use client";

import {
    useEffect,
    useId,
    useRef,
    useState,
} from "react";

import { useRouter } from "next/navigation";

import {
    Search,
    House,
    UserRound,
    Layers,
    FolderCode,
    Mail,
    Code,
    ArrowUpRight,
    X,
    SearchX,
} from "lucide-react";

import { projects } from "@/lib/projects";

const navigation = [
    {
        title: "Trang chủ",
        href: "/",
        icon: House,
        keywords: "home",
        group: "Điều hướng",
    },
    {
        title: "Giới thiệu",
        href: "/about",
        icon: UserRound,
        keywords: "about profile",
        group: "Điều hướng",
    },
    {
        title: "Kỹ năng",
        href: "/skills",
        icon: Layers,
        keywords: "skills technology",
        group: "Điều hướng",
    },
    {
        title: "Dự án",
        href: "/projects",
        icon: FolderCode,
        keywords: "projects",
        group: "Điều hướng",
    },
    {
        title: "Liên hệ",
        href: "/contact",
        icon: Mail,
        keywords: "contact email",
        group: "Điều hướng",
    },
    {
        title: "GitHub Repositories",
        href: "/projects#github",
        icon: Code,
        keywords: "github repository source code",
        group: "Điều hướng",
    },
];

const commands = [
    ...navigation,
    ...projects.map((project) => ({
        title: project.title,
        href: `/projects/${project.slug}`,
        icon: FolderCode,
        keywords: [
            project.slug,
            project.category,
            project.description,
            ...project.tags,
        ].join(" "),
        group: "Dự án",
    })),
];

function normalize(value: string) {
    return value
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d");
}

export default function CommandPalette() {
    const router = useRouter();

    const dialogRef = useRef<HTMLDialogElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const resultsRef = useRef<HTMLDivElement>(null);

    const titleId = useId();

    const [query, setQuery] = useState("");
    const [active, setActive] = useState(0);
    const [isOpen, setIsOpen] = useState(false);

    const keywords = normalize(query)
        .trim()
        .split(/\s+/)
        .filter(Boolean);

    const results = commands.filter((item) => {
        const text = normalize(
            `${item.title} ${item.keywords}`
        );

        return keywords.every(
            (keyword) => text.includes(keyword)
        );
    });

    function openPalette() {
        const dialog = dialogRef.current;

        if (!dialog || dialog.open) return;

        if (document.querySelector("dialog[open]")) {
            return;
        }

        setQuery("");
        setActive(0);
        dialog.showModal();
        setIsOpen(true);

        inputRef.current?.focus();
    }

    function closePalette() {
        dialogRef.current?.close();
    }

    function selectCommand(href: string) {
        closePalette();
        router.push(href);
    }

    useEffect(() => {
        function handleShortcut(event: KeyboardEvent) {
            if (
                (event.ctrlKey || event.metaKey) &&
                event.key.toLowerCase() === "k"
            ) {
                if (
                    document.querySelector("dialog[open]") &&
                    !dialogRef.current?.open
                ) {
                    return;
                }

                event.preventDefault();

                if (dialogRef.current?.open) {
                    dialogRef.current.close();
                    return;
                }

                const dialog = dialogRef.current;

                if (!dialog) return;

                setQuery("");
                setActive(0);
                dialog.showModal();
                setIsOpen(true);
                inputRef.current?.focus();
            }
        }

        window.addEventListener(
            "keydown",
            handleShortcut
        );

        return () => {
            window.removeEventListener(
                "keydown",
                handleShortcut
            );
        };
    }, []);

    useEffect(() => {
        if (!isOpen) return;

        const item = resultsRef.current
            ?.querySelector(`[data-command-index="${active}"]`);

        item?.scrollIntoView({
            block: "nearest",
        });
    }, [active, isOpen]);

    return (
        <>
            <button
                type="button"
                className="command-trigger"
                onClick={openPalette}
                aria-label="Tìm kiếm nhanh"
                aria-haspopup="dialog"
                aria-keyshortcuts="Control+K Meta+K"
                title="Tìm kiếm nhanh (Ctrl + K)"
            >
                <Search size={19} />
                <kbd>Ctrl K</kbd>
            </button>

            <dialog
                ref={dialogRef}
                className="command-dialog"
                aria-labelledby={titleId}
                onClose={() => setIsOpen(false)}
                onClick={(event) => {
                    if (event.target === event.currentTarget) {
                        closePalette();
                    }
                }}
            >
                <div className="command-shell">
                    <h2 id={titleId} className="sr-only">
                        Tìm kiếm và điều hướng nhanh
                    </h2>

                    <div className="command-search">
                        <Search size={21} />

                        <input
                            ref={inputRef}
                            type="search"
                            value={query}
                            aria-label="Tìm kiếm trang hoặc dự án"
                            placeholder="Tìm kiếm trang, dự án..."
                            onChange={(event) => {
                                setQuery(event.target.value);
                                setActive(0);
                            }}
                            onKeyDown={(event) => {
                                if (event.key === "ArrowDown") {
                                    event.preventDefault();

                                    if (results.length > 0) {
                                        setActive(
                                            (value) =>
                                                (value + 1) % results.length
                                        );
                                    }
                                }

                                if (event.key === "ArrowUp") {
                                    event.preventDefault();

                                    if (results.length > 0) {
                                        setActive(
                                            (value) =>
                                                (value - 1 + results.length) %
                                                results.length
                                        );
                                    }
                                }

                                if (event.key === "Enter") {
                                    event.preventDefault();

                                    const item = results[active];

                                    if (item) {
                                        selectCommand(item.href);
                                    }
                                }
                            }}
                        />

                        <button
                            type="button"
                            onClick={closePalette}
                            aria-label="Đóng tìm kiếm"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    <div
                        ref={resultsRef}
                        className="command-results"
                    >
                        {results.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <div key={item.href}>
                                    {(
                                        index === 0 ||
                                        results[index - 1].group !== item.group
                                    ) && (
                                            <p className="command-group">
                                                {item.group}
                                            </p>
                                        )}

                                    <button
                                        type="button"
                                        data-command-index={index}
                                        data-active={index === active}
                                        className="command-item"
                                        onMouseEnter={() => setActive(index)}
                                        onFocus={() => setActive(index)}
                                        onClick={() =>
                                            selectCommand(item.href)
                                        }
                                    >
                                        <Icon size={19} />

                                        <span>{item.title}</span>

                                        <ArrowUpRight size={16} />
                                    </button>
                                </div>
                            );
                        })}

                        {results.length === 0 && (
                            <div className="command-empty">
                                <SearchX size={30} />

                                <p>Không tìm thấy kết quả phù hợp.</p>
                            </div>
                        )}
                    </div>

                    <div className="command-footer">
                        <span>↑ ↓ Di chuyển</span>
                        <span>Enter Chọn</span>
                        <span>Esc Đóng</span>
                    </div>
                </div>
            </dialog>
        </>
    );
}
