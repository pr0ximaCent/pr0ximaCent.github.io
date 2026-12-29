import type { Item } from "@/content/more";

function ItemView({ item }: { item: Item }) {
    return (
        <li className="py-5">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-serif text-[1.2rem] leading-snug">{item.title}</h3>
                {item.period && <p className="text-sm text-ink-3">{item.period}</p>}
            </div>
            {(item.org || item.badge) && (
                <p className="mt-0.5 text-sm text-ink-2">
                    {item.org}
                    {item.org && item.badge && " · "}
                    {item.badge && <span className="font-medium text-ink">{item.badge}</span>}
                </p>
            )}
            {item.body && <p className="mt-2 max-w-[68ch] text-[15px] leading-relaxed text-ink-2">{item.body}</p>}
            {item.bullets && (
                <ul className="mt-2 max-w-[68ch] space-y-1.5 text-[15px] leading-relaxed text-ink-2">
                    {item.bullets.map((b) => (
                        <li key={b} className="grid grid-cols-[18px_minmax(0,1fr)]">
                            <span aria-hidden="true" className="text-ink-3">
                                –
                            </span>
                            <span>{b}</span>
                        </li>
                    ))}
                </ul>
            )}
            {item.tags && <p className="mt-2 text-sm text-ink-3">{item.tags.join(", ")}</p>}
            {item.links && (
                <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                    {item.links.map((l) => (
                        <a key={l.href} className="link text-ink" href={l.href}>
                            {l.label}
                        </a>
                    ))}
                </p>
            )}
        </li>
    );
}

/** A divided list of entries; `columns` puts short entries side by side on wide screens. */
export function ItemList({ items, columns = false }: { items: Item[]; columns?: boolean }) {
    return (
        <ul
            className={
                columns
                    ? "grid gap-x-12 border-t border-rule sm:grid-cols-2 [&>li]:border-b [&>li]:border-rule"
                    : "max-w-3xl divide-y divide-rule border-y border-rule"
            }
        >
            {items.map((item) => (
                <ItemView key={item.title + (item.org ?? "")} item={item} />
            ))}
        </ul>
    );
}
