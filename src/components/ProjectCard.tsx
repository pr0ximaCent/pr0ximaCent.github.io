import Image from "next/image";

import { LinkButtons } from "@/components/LinkButtons";
import type { Item } from "@/content/more";

/** A project with its picture on top. Cards in a row share one height, so the links line up at the bottom. */
export function ProjectCard({ item }: { item: Item }) {
    return (
        <li className="flex flex-col border border-rule">
            {item.image && (
                <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    loading="eager"
                    placeholder="blur"
                    className="aspect-video h-auto w-full border-b border-rule object-cover"
                />
            )}
            <div className="flex flex-1 flex-col p-5 sm:p-6">
                {(item.org || item.badge) && (
                    <p className="text-sm text-ink-2">
                        {item.org}
                        {item.org && item.badge && " · "}
                        {item.badge && <span className="font-medium text-ink">{item.badge}</span>}
                    </p>
                )}
                <h3 className="mt-1 font-serif text-[1.35rem] leading-snug">{item.title}</h3>
                {item.body && <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{item.body}</p>}
                {item.tags && <p className="mt-3 text-sm text-ink-3">{item.tags.join(", ")}</p>}
                {item.links && (
                    <div className="mt-auto pt-5">
                        <LinkButtons links={item.links} about={item.title} />
                    </div>
                )}
            </div>
        </li>
    );
}
