import type { Prose as Parts } from "@/content/profile";

/** Running text with inline links. */
export function Prose({ parts }: { parts: Parts }) {
    return parts.map((part) =>
        typeof part === "string" ? (
            part
        ) : (
            <a key={part.href} className="link text-ink" href={part.href}>
                {part.text}
            </a>
        ),
    );
}
