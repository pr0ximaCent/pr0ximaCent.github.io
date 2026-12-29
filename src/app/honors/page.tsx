import type { Metadata } from "next";

import { ItemList } from "@/components/ItemList";
import { PageShell } from "@/components/PageShell";
import { Section } from "@/components/Section";
import { honorsArchive } from "@/content/more";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
    title: `Honors & awards · ${profile.name}`,
    description: "Every award, competition and recognition, from research shared tasks to school science fairs.",
};

const slug = (s: string) =>
    s
        .toLowerCase()
        .replace(/[^a-z]+/g, "-")
        .replace(/^-|-$/g, "");

export default function HonorsPage() {
    return (
        <PageShell
            current="honors"
            title="Honors & awards"
            intro="The complete list, from research shared tasks and international competitions back to school science fairs."
        >
            {honorsArchive.map((group, i) => (
                <Section key={group.heading} id={slug(group.heading)} title={group.heading}>
                    <ItemList items={group.items} columns={i > 0} />
                </Section>
            ))}
        </PageShell>
    );
}
