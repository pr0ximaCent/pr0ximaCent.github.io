import { SpikeRaster } from "@/components/SpikeRaster";
import { type ChapterEntry, chapters } from "@/content/profile";
import { pubById } from "@/content/publications";

/** Papers take their title, link and venue from the publication list; other work carries its own. */
function describe(entry: ChapterEntry) {
    if (!("pubId" in entry)) return { id: entry.id, title: entry.title, href: entry.href, meta: [entry.meta] };
    const pub = pubById(entry.pubId);
    const venue = pub.status === "published" || pub.status === "presented" ? pub.venueShort : pub.venue;
    return { id: pub.id, title: pub.title, href: pub.href, meta: [venue, entry.role] };
}

function Entry({ entry }: { entry: ChapterEntry }) {
    const { id, title, href, meta } = describe(entry);

    return (
        <article id={`work-${id}`} className="scroll-mt-28 py-6 first:pt-0 lg:scroll-mt-24">
            <h3 className="font-serif text-[1.25rem] leading-snug">
                {href ? (
                    <a className="link" href={href}>
                        {title}
                    </a>
                ) : (
                    title
                )}
            </h3>
            {meta.some(Boolean) && <p className="mt-1 text-sm text-ink-2">{meta.filter(Boolean).join(" · ")}</p>}
            <p className="mt-2 max-w-[68ch] text-[15px] leading-relaxed text-ink-2">{entry.summary}</p>
        </article>
    );
}

/**
 * One chapter per step of the research path. A single line runs down the left edge, continuing the path from the
 * top of the page; the stretch into the PhD step is dashed in the accent, as it is in the path.
 */
export function Chapters() {
    return (
        <div className="border-t border-rule">
            {chapters.map((chapter, i) => {
                const prev = chapters[i - 1];
                return (
                    <section
                        key={chapter.id}
                        id={chapter.id}
                        aria-labelledby={`${chapter.id}-title`}
                        className="grid scroll-mt-28 grid-cols-[1.25rem_minmax(0,1fr)] gap-x-4 sm:grid-cols-[3rem_minmax(0,1fr)] lg:scroll-mt-20"
                    >
                        <div className="relative" aria-hidden="true">
                            {prev && (
                                <span
                                    className={`absolute top-0 left-[5px] h-[4.1rem] border-l ${
                                        chapter.next ? "border-dashed border-accent" : "border-ink-3"
                                    }`}
                                />
                            )}
                            <span
                                className={`absolute top-[4.1rem] left-0 h-3 w-3 rounded-full border-2 ${
                                    chapter.next ? "border-accent bg-paper" : "border-ink bg-ink"
                                }`}
                            />
                            <span
                                className={`absolute top-[calc(4.1rem+12px)] bottom-0 left-[5px] border-l ${
                                    chapter.next ? "border-dashed border-accent" : "border-ink-3"
                                }`}
                            />
                        </div>
                        <div className="min-w-0 pt-16 pb-12">
                            <p className="text-sm text-ink-3">
                                0{i + 1}
                                {chapter.next && <span className="ml-2 text-accent">Next: PhD</span>}
                            </p>
                            <h2
                                id={`${chapter.id}-title`}
                                className="mt-1 font-serif text-[2rem] leading-tight tracking-tight"
                            >
                                {chapter.verb}
                            </h2>
                            <p className="mt-1 font-serif text-[1.2rem] leading-snug text-ink-2 italic">
                                {chapter.question}
                            </p>
                            <div className="mt-8 max-w-3xl divide-y divide-rule">
                                {chapter.entries.map((entry) => (
                                    <Entry key={"pubId" in entry ? entry.pubId : entry.id} entry={entry} />
                                ))}
                            </div>
                            {chapter.next && (
                                <div id="credit-figure" className="mt-6 max-w-3xl scroll-mt-28 lg:scroll-mt-24">
                                    <SpikeRaster />
                                </div>
                            )}
                        </div>
                    </section>
                );
            })}
        </div>
    );
}
