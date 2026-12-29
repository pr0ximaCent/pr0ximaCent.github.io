import { type ChapterEntry, chapters, research } from "@/content/profile";
import { pubById } from "@/content/publications";

function entryRef(entry: ChapterEntry) {
    if ("pubId" in entry) return { id: entry.pubId, label: pubById(entry.pubId).venueShort };
    return { id: entry.id, label: entry.short ?? entry.title };
}

/** The research question and the four-step path that the chapters below follow. */
export function ResearchPath() {
    return (
        <section
            id="research"
            className="scroll-mt-28 border-t border-rule pt-14 pb-16 sm:pt-20 sm:pb-20 lg:scroll-mt-20"
        >
            <h2 className="font-serif text-[1.75rem] leading-tight tracking-tight">Research</h2>
            <p
                id="question"
                className="mt-8 max-w-4xl scroll-mt-28 font-serif text-[clamp(1.9rem,4.2vw,2.9rem)] leading-[1.12] tracking-[-0.015em] text-ink"
            >
                {research.question}
            </p>

            <ol id="trajectory" className="mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-4">
                {chapters.map((stage, i) => (
                    <li key={stage.id} className="min-w-0">
                        <div className="flex items-center" aria-hidden="true">
                            <span
                                className={`h-3 w-3 shrink-0 rounded-full border-2 ${
                                    stage.next ? "border-accent bg-paper" : "border-ink bg-ink"
                                }`}
                            />
                            <span
                                className={`ml-2 h-0 flex-1 border-t ${
                                    stage.next ? "border-dashed border-accent" : "border-ink-3"
                                }`}
                            />
                        </div>
                        <p className="mt-4 text-sm text-ink-3">
                            0{i + 1}
                            {stage.next && <span className="ml-2 text-accent">Next: PhD</span>}
                        </p>
                        <h3 className="mt-1 font-serif text-[1.4rem] leading-tight">
                            <a href={`#${stage.id}`} className="hover:underline">
                                {stage.verb}
                            </a>
                        </h3>
                        <p className="mt-1 font-serif text-[1.05rem] leading-snug text-ink italic">{stage.question}</p>
                        <p className="mt-2 text-sm leading-relaxed text-ink-2">{stage.body}</p>
                        {!stage.next && (
                            <p className="mt-3 text-sm text-ink-2">
                                {stage.entries.map(entryRef).map((ref, j, all) => (
                                    <span key={ref.id}>
                                        <a className="link" href={`#work-${ref.id}`}>
                                            {ref.label}
                                        </a>
                                        {j < all.length - 1 && ", "}
                                    </span>
                                ))}
                            </p>
                        )}
                    </li>
                ))}
            </ol>
        </section>
    );
}
