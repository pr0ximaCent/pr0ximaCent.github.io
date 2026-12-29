import Image from "next/image";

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

/** Diagrams have dark lines on white or transparent, so the frame stays white in dark mode. */
function FigureLink({ figure, href, sizes, fit }: { figure: Figure; href: string; sizes: string; fit?: string }) {
    return (
        <figure>
            <a href={href} className="block border border-rule bg-white">
                <Image src={figure.src} alt={figure.alt} sizes={sizes} className={fit ?? "h-auto w-full"} />
            </a>
            {figure.caption && (
                <figcaption className="mt-2 text-sm leading-snug text-ink-3">{figure.caption}</figcaption>
            )}
        </figure>
    );
}

function Point({ label, children }: { label: string; children: string }) {
    return (
        <p>
            <strong className="font-semibold text-ink">{label}.</strong> {children}
        </p>
    );
}

/** One piece of imaging work: figure, venue, title, what the problem was, what was done, and links. */
export function ImagingCard({ entry, wide = false }: { entry: ImagingPaper | ImagingProject; wide?: boolean }) {
    const { id, title, meta, authors, links } = describe(entry);
    const poster = "poster" in entry ? entry.poster : undefined;

    return (
        <article id={id} className="scroll-mt-28 lg:scroll-mt-20">
            <FigureLink
                figure={entry.figure}
                href={entry.figure.src.src}
                sizes={wide ? "(min-width: 1080px) 1016px, 100vw" : "(min-width: 768px) 490px, 100vw"}
                fit={wide ? undefined : `${"pubId" in entry ? "aspect-[15/8]" : "aspect-[5/2]"} h-auto w-full object-contain p-2`}
            />
            <div className={poster ? "mt-5 grid gap-x-12 gap-y-8 md:grid-cols-[minmax(0,1fr)_15rem]" : "mt-5"}>
                <div>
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
                    <div className="mt-4 max-w-[68ch] space-y-3 text-[15px] leading-relaxed text-ink-2">
                        <Point label="Problem">{entry.problem}</Point>
                        <Point label="Approach">{entry.approach}</Point>
                        {entry.result && <Point label="Result">{entry.result}</Point>}
                    </div>
                    <ul className="mt-5 flex flex-wrap gap-2 text-sm">
                        {links.map((l) => (
                            <li key={l.href}>
                                <a
                                    href={l.href}
                                    aria-label={`${l.label}: ${title}`}
                                    className="block border border-ink-3 px-3.5 py-1.5 text-ink hover:border-ink hover:bg-paper-2"
                                >
                                    {l.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
                {poster && (
                    <div className="max-w-[15rem]">
                        <FigureLink figure={poster} href={poster.href} sizes="240px" />
                    </div>
                )}
            </div>
        </article>
    );
}
