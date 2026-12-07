
"use client";

import {
    useEffect,
    useRef,
    useState,
    useSyncExternalStore,
} from "react";

const STORAGE_KEY = "portfolio-color-intensity";
const CHANGE_EVENT = "portfolio-intensity-change";
const DEFAULT_VALUE = 55;

let currentValue = DEFAULT_VALUE;

function getSnapshot() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);

        if (saved !== null) {
            const value = Number(saved);

            if (Number.isFinite(value)) {
                return Math.min(100, Math.max(0, value));
            }
        }
    } catch { }

    return currentValue;
}

function getServerSnapshot() {
    return DEFAULT_VALUE;
}

function subscribe(callback: () => void) {
    window.addEventListener(CHANGE_EVENT, callback);
    window.addEventListener("storage", callback);

    return () => {
        window.removeEventListener(CHANGE_EVENT, callback);
        window.removeEventListener("storage", callback);
    };
}

function updateIntensity(value: number) {
    currentValue = value;

    try {
        localStorage.setItem(STORAGE_KEY, String(value));
    } catch { }

    window.dispatchEvent(new Event(CHANGE_EVENT));
}

export default function ColorIntensity() {
    const [open, setOpen] = useState(false);

    const intensity = useSyncExternalStore(
        subscribe,
        getSnapshot,
        getServerSnapshot
    );

    const wrapperRef = useRef<HTMLDivElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        document.documentElement.style.setProperty(
            "--candy-intensity",
            String(intensity / 100)
        );
    }, [intensity]);

    useEffect(() => {
        if (!open) return;

        function handleOutside(event: PointerEvent) {
            if (
                !wrapperRef.current?.contains(event.target as Node)
            ) {
                setOpen(false);
            }
        }

        function handleEscape(event: KeyboardEvent) {
            if (event.key === "Escape") {
                setOpen(false);
                buttonRef.current?.focus();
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
    }, [open]);

    return (
        <div
            ref={wrapperRef}
            className="color-control"
        >
            <button
                ref={buttonRef}
                type="button"
                className={`color-control-button ${open ? "color-control-active" : ""
                    }`}
                onClick={() => setOpen((value) => !value)}
                aria-label="Điều chỉnh màu nền"
                aria-expanded={open}
                aria-controls="color-intensity-panel"
                title="Điều chỉnh màu nền"
            >
                <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >
                    <path d="M4 7h16M4 12h16M4 17h16" />
                    <circle cx="8" cy="7" r="2" fill="currentColor" />
                    <circle cx="16" cy="12" r="2" fill="currentColor" />
                    <circle cx="10" cy="17" r="2" fill="currentColor" />
                </svg>
            </button>

            {open && (
                <div
                    id="color-intensity-panel"
                    className="color-control-panel"
                >
                    <div className="flex items-center justify-between gap-3">
                        <label
                            htmlFor="color-intensity"
                            className="text-sm font-semibold"
                        >
                            Cường độ màu nền
                        </label>

                        <span className="color-intensity-value">
                            {intensity}%
                        </span>
                    </div>

                    <input
                        id="color-intensity"
                        type="range"
                        min={0}
                        max={100}
                        step={1}
                        value={intensity}
                        onChange={(event) =>
                            updateIntensity(Number(event.target.value))
                        }
                        className="color-intensity-slider"
                    />

                    <div className="color-control-labels">
                        <span>☀ Nhạt</span>
                        <span>Đậm ☾</span>
                    </div>

                    <button
                        type="button"
                        className="color-reset-button"
                        onClick={() =>
                            updateIntensity(DEFAULT_VALUE)
                        }
                    >
                        ↻ Khôi phục mặc định
                    </button>
                </div>
            )}
        </div>
    );
}
