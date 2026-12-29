import type { Metadata } from "next";

import { ItemList } from "@/components/ItemList";
import { PageShell } from "@/components/PageShell";
import { Section } from "@/components/Section";
import { earlierResearch, projects } from "@/content/more";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
    title: `Projects · ${profile.name}`,
    description: "AI tools, hackathon projects, and earlier blockchain research by Sabik Aftahee.",
};

export default function ProjectsPage() {
    return (
        <PageShell
            current="projects"
            title="Projects"
            intro="Things I've built outside my papers: AI tools, hackathon projects, and my earlier research on blockchain and fintech."
        >
            <Section id="built" title="AI & software">
                <ItemList items={projects} />
            </Section>
            <Section id="earlier" title="Earlier research: blockchain & fintech">
                <ItemList items={earlierResearch} />
            </Section>
        </PageShell>
    );
}
