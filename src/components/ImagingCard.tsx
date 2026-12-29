import Image from "next/image";

import { LinkButtons } from "@/components/LinkButtons";
import type { Figure, ImagingPaper, ImagingProject } from "@/content/imaging";
import type { Link } from "@/content/more";
import { ME, pubById } from "@/content/publications";

/** Papers take their title, authors, venue and paper link from the publication list; projects carry their own. */
function describe(entry: ImagingPaper | ImagingProject) {
    if (!("pubId" in entry)) return { id: entry.id, title: entry.title, meta: entry.meta, links: entry.links };
    const pub = pubById(entry.pubId);
    const links: Link[] = pub.href ? [{ label: "Paper", href: pub.href }, ...entry.links] : entry.links;
    return {
        id: pub.id,
        title: pub.title,
        meta: [pub.venueShort, pub.note].filter(Boolean).join(" · "),
        authors: pub.authors,
        links,
    };
}

/** Links to the full-size picture. Loaded right away, so nobody scrolls past an empty frame on a slow connection. */
function Picture({ figure, href, className }: { figure: Figure; href?: string; className: string }) {
    return (
        <a href={href ?? figure.src.src} className="block">
            <Image src={figure.src} alt={figure.alt} loading="eager" placeholder="blur" className={className} />
        </a>
    );
}

function Point({ label, children }: { label: string; children: string }) {
    return (
        <p>
            <strong className="font-semibold text-ink">{label}.</strong> {children}
        </p>
    );
}

/**
 * One piece of imaging work: pictures on top, then venue, title, problem, approach, result and links.
 * A paper with a poster spans the grid and shows its figure and the poster side by side.
 */
export function ImagingCard({ entry }: { entry: ImagingPaper | ImagingProject }) {
    const { id, title, meta, authors, links } = describe(entry);
    const { figure, example } = entry;
    const poster = "poster" in entry ? entry.poster : undefined;

    return (
        <article
            id={id}
            className={`flex scroll-mt-28 flex-col border border-rule lg:scroll-mt-20 ${poster ? "md:col-span-2" : ""}`}
        >
            {/* Diagrams have dark lines on white, so the picture area stays white in dark mode. */}
            <div className="border-b border-rule bg-white">
                {poster ? (
                    // The column widths follow the two pictures' proportions, which gives them the same height.
                    <div className="grid items-center gap-5 p-5 md:grid-cols-[1.781fr_0.707fr]">
                        <Picture figure={figure} className="h-auto w-full" />
                        <Picture
                            figure={poster}
                            href={poster.href}
                            className="mx-auto h-auto w-full max-w-[15rem] border border-[#e2e2dd] md:max-w-none"
                        />
                    </div>
                ) : (
                    <Picture figure={figure} className="aspect-[15/8] h-auto w-full object-contain p-4" />
                )}
                {example && <Picture figure={example} className="h-auto w-full border-t border-[#e2e2dd] px-4 py-3" />}
            </div>
            <div className="flex flex-1 flex-col p-5 sm:p-6">
                <p className="text-sm text-ink-2">{meta}</p>
                <h3 className="mt-1 font-serif text-[1.35rem] leading-snug">{title}</h3>
                {authors && (
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-2">
                        {authors.map((a, i) => (
                            <span key={a}>
                                {a === ME ? <strong className="font-semibold text-ink">{a}</strong> : a}
                                {i < authors.length - 1 && ", "}
                            </span>
                        ))}
                    </p>
                )}
                <div
                    className={`mt-4 text-[15px] leading-relaxed text-ink-2 ${
                        poster ? "grid gap-x-10 gap-y-3 md:grid-cols-2" : "space-y-3"
                    }`}
                >
                    <div className="space-y-3">
                        <Point label="Problem">{entry.problem}</Point>
                        <Point label="Approach">{entry.approach}</Point>
                    </div>
                    {entry.result && <Point label="Result">{entry.result}</Point>}
                </div>
                {(example?.caption || figure.caption) && (
                    <p className="mt-3 text-sm leading-snug text-ink-3">{example?.caption ?? figure.caption}</p>
                )}
                <div className="mt-auto pt-5">
                    <LinkButtons links={links} about={title} />
                </div>
            </div>
        </article>
    );
}
