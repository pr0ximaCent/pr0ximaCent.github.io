"use client";

export function ThemeToggle() {
    const toggle = () => {
        const root = document.documentElement;
        const current =
            root.dataset.theme ?? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
        const next = current === "dark" ? "light" : "dark";
        root.dataset.theme = next;
        try {
            localStorage.setItem("theme", next);
        } catch {
            // Storage can be blocked; the choice then lasts for this page view only.
        }
    };

    return (
        <button
            type="button"
            onClick={toggle}
            aria-label="Toggle dark mode"
            className="grid h-8 w-8 cursor-pointer place-items-center text-ink-2 hover:bg-paper-2 hover:text-ink"
        >
            <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true">
                <circle cx="8" cy="8" r="6.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <path d="M8 1.75 A6.25 6.25 0 0 1 8 14.25 Z" fill="currentColor" />
            </svg>
        </button>
    );
}
