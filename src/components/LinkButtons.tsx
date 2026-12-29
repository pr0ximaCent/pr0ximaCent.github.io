import type { Link } from "@/content/more";

/** The row of links at the bottom of a card. `about` names the card for screen readers. */
export function LinkButtons({ links, about }: { links: Link[]; about: string }) {
    return (
        <ul className="flex flex-wrap gap-2 text-sm">
            {links.map((l) => (
                <li key={l.href}>
                    <a
                        href={l.href}
                        aria-label={`${l.label}: ${about}`}
                        className="block border border-ink-3 px-3.5 py-1.5 text-ink hover:border-ink hover:bg-paper-2"
                    >
                        {l.label}
                    </a>
                </li>
            ))}
        </ul>
    );
}
