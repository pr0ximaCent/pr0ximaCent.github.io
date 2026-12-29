"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import { Avatar } from "@/components/tour/Avatar";
import { type AvatarSprites, greeting, tourStops } from "@/content/tour";

type Phase = "hidden" | "greet" | "tour" | "parked";

const SEEN_KEY = "tour-seen";
const TYPE_MS = 18;

function subscribeReducedMotion(onChange: () => void) {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
}

function useReducedMotion() {
    return useSyncExternalStore(
        subscribeReducedMotion,
        () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
        () => false,
    );
}

function readSeen(): boolean {
    try {
        return localStorage.getItem(SEEN_KEY) === "1";
    } catch {
        return false;
    }
}

function markSeen() {
    try {
        localStorage.setItem(SEEN_KEY, "1");
    } catch {
        // Storage can be blocked (private mode); the tour just offers itself again next time.
    }
}

export function Tour({ sprites }: { sprites?: AvatarSprites }) {
    const reduced = useReducedMotion();
    const [phase, setPhase] = useState<Phase>("hidden");
    const [step, setStep] = useState(0);
    const [typed, setTyped] = useState(0);
    const nextRef = useRef<HTMLButtonElement>(null);

    const stop = tourStops[step];
    const text = phase === "greet" ? greeting : phase === "tour" ? stop.text : "";
    const shown = reduced ? text.length : Math.min(typed, text.length);
    const typing = shown < text.length;
    const expression = phase === "greet" ? "wave" : phase === "tour" ? stop.expression : "neutral";

    // First visit: pop up and offer the tour. Returning visitors just get the quiet launcher.
    useEffect(() => {
        const seen = readSeen();
        const timer = window.setTimeout(
            () => {
                setTyped(0);
                setPhase(seen ? "parked" : "greet");
            },
            seen ? 400 : 1400,
        );
        return () => window.clearTimeout(timer);
    }, []);

    // Typewriter for the speech bubble; one character per tick until the line is complete.
    useEffect(() => {
        if (reduced || !typing) return;
        const timer = window.setInterval(() => setTyped((n) => n + 1), TYPE_MS);
        return () => window.clearInterval(timer);
    }, [reduced, typing, phase, step]);

    // Scroll the page to what the avatar is talking about and outline it; the target is outside this component.
    useEffect(() => {
        if (phase !== "tour") return;
        const el = document.getElementById(stop.target);
        if (!el) return;
        el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: stop.block ?? "start" });
        el.setAttribute("data-tour-focus", "");
        return () => el.removeAttribute("data-tour-focus");
    }, [phase, stop, reduced]);

    const begin = () => {
        setStep(0);
        setTyped(0);
        setPhase("tour");
        nextRef.current?.focus();
    };

    const reopen = () => {
        setTyped(0);
        setPhase("greet");
    };

    const park = () => {
        markSeen();
        setPhase("parked");
    };

    const next = () => {
        // "Show me" is an explicit choice, so it starts the tour even mid-greeting.
        if (phase === "greet") return begin();
        // During the tour, the first press finishes the line being typed; the next one advances.
        if (typing) {
            setTyped(text.length);
            return;
        }
        if (step === tourStops.length - 1) return park();
        setStep(step + 1);
        setTyped(0);
    };

    const back = () => {
        if (step === 0) return;
        setStep(step - 1);
        setTyped(Number.MAX_SAFE_INTEGER);
    };

    // Keyboard control while the bubble is open: → / Enter next, ← back, Esc close.
    useEffect(() => {
        if (phase !== "greet" && phase !== "tour") return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") park();
            else if (phase === "tour" && e.key === "ArrowRight") next();
            else if (phase === "tour" && e.key === "ArrowLeft") back();
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    });

    if (phase === "hidden") return null;

    const open = phase === "greet" || phase === "tour";
    const bubbleKey = phase === "tour" ? `tour-${step}` : phase;

    return (
        <div className="no-print pointer-events-none fixed bottom-0 left-3 z-50 flex items-end gap-2 sm:left-6">
            <button
                type="button"
                onClick={open ? next : reopen}
                aria-label={open ? "Continue tour" : "Open the guided tour"}
                className={`group pointer-events-auto relative shrink-0 cursor-pointer transition-[width,height] duration-300 ${
                    open ? "h-[104px] w-[89px] sm:h-[140px] sm:w-[120px]" : "h-[70px] w-[60px] sm:h-[84px] sm:w-[72px]"
                } avatar-pop`}
            >
                <span className="avatar-bob block h-full w-full">
                    <Avatar expression={expression} talking={open && typing} sprites={sprites} />
                </span>
                {!open && (
                    <span className="absolute bottom-3 left-full ml-2 border border-ink bg-paper px-2 py-1 text-xs whitespace-nowrap text-ink opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                        Take the tour
                    </span>
                )}
            </button>

            {open && (
                <div
                    key={bubbleKey}
                    role="dialog"
                    aria-label="Guided tour"
                    className="bubble-in pointer-events-auto relative mb-14 w-[min(330px,calc(100vw-130px))] border border-ink bg-paper p-4 sm:mb-20"
                >
                    <button
                        type="button"
                        onClick={park}
                        aria-label="Close tour"
                        className="absolute top-2 right-2 grid h-7 w-7 cursor-pointer place-items-center text-ink-3 hover:bg-paper-2 hover:text-ink"
                    >
                        <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden="true">
                            <path
                                d="M2 2 L10 10 M10 2 L2 10"
                                stroke="currentColor"
                                strokeWidth="1.6"
                                strokeLinecap="round"
                            />
                        </svg>
                    </button>

                    <p className="pr-6 text-[15px] leading-relaxed text-ink" aria-hidden="true">
                        {text.slice(0, shown)}
                        <span className="invisible">{text.slice(shown)}</span>
                    </p>
                    <p className="sr-only" aria-live="polite">
                        {text}
                    </p>

                    <div className="mt-3 flex items-center justify-between gap-3">
                        {phase === "tour" ? (
                            <span className="text-sm text-ink-3">
                                {step + 1} / {tourStops.length}
                            </span>
                        ) : (
                            <button
                                type="button"
                                onClick={park}
                                className="cursor-pointer text-sm text-ink-2 underline-offset-4 hover:underline"
                            >
                                I&apos;ll browse
                            </button>
                        )}
                        <div className="flex items-center gap-1.5">
                            {phase === "tour" && step > 0 && (
                                <button
                                    type="button"
                                    onClick={back}
                                    className="cursor-pointer px-3 py-1.5 text-sm text-ink-2 hover:bg-paper-2 hover:text-ink"
                                >
                                    Back
                                </button>
                            )}
                            <button
                                ref={nextRef}
                                type="button"
                                onClick={next}
                                className="cursor-pointer bg-ink px-3.5 py-1.5 text-sm font-medium text-paper hover:opacity-90"
                            >
                                {phase === "greet" ? "Show me" : step === tourStops.length - 1 ? "Done" : "Next"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
