import Link from "next/link";

import { Section, SubHeading } from "@/components/Section";
import { experience, honors } from "@/content/profile";

type Item = { org: string; role: string; period: string; body: string; with?: string };

function Timeline({ heading, items }: { heading: string; items: Item[] }) {
    return (
        <div>
            <SubHeading>{heading}</SubHeading>
            <ol className="mt-1 divide-y divide-rule">
                {items.map((item) => (
                    <li key={item.org + item.role} className="py-4">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                            <p className="font-medium">{item.org}</p>
                            {item.period && <p className="text-sm text-ink-3">{item.period}</p>}
                        </div>
                        <p className="text-sm text-ink-2">
                            {item.role}
                            {item.with && `, with ${item.with}`}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-ink-2">{item.body}</p>
                    </li>
                ))}
            </ol>
        </div>
    );
}

export function Experience() {
    return (
        <Section id="experience" title="Experience">
            <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
                <Timeline heading="Research" items={experience.research} />
                <div className="space-y-10">
                    <Timeline heading="Industry" items={experience.industry} />
                    <Timeline heading="Education" items={experience.education} />
                </div>
            </div>
        </Section>
    );
}

export function Honors() {
    return (
        <Section id="honors" title="Selected honors">
            <ul className="max-w-3xl divide-y divide-rule border-y border-rule">
                {honors.map((h) => (
                    <li key={h.title + h.event} className="flex flex-wrap items-baseline justify-between gap-x-6 py-3">
                        <p className="text-[15px]">
                            <span className="text-ink">{h.title}</span>
                            <span className="text-ink-2">, {h.event}</span>
                        </p>
                        {"year" in h && <p className="text-sm text-ink-3">{h.year}</p>}
                    </li>
                ))}
            </ul>
            <p className="mt-8 max-w-3xl text-[15px] leading-relaxed text-ink-2">
                Outside research:{" "}
                <Link className="link text-ink" href="/projects">
                    projects
                </Link>{" "}
                from hackathons and earlier blockchain work,{" "}
                <Link className="link text-ink" href="/activities">
                    leadership, teaching and volunteering
                </Link>
                , and{" "}
                <Link className="link text-ink" href="/honors">
                    the full list of honors
                </Link>
                .
            </p>
        </Section>
    );
}
