import type { Metadata } from "next";

import { ItemList } from "@/components/ItemList";
import { PageShell } from "@/components/PageShell";
import { Section } from "@/components/Section";
import { certifications, competitiveProgramming, leadership, teaching, training, volunteering } from "@/content/more";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
    title: `Activities · ${profile.name}`,
    description: "Leadership, teaching, volunteering, competitive programming and certifications.",
};

export default function ActivitiesPage() {
    return (
        <PageShell
            current="activities"
            title="Activities"
            intro="Leadership, teaching and community work alongside research, plus training, competitive programming and certifications."
        >
            <Section id="leadership" title="Positions of responsibility">
                <ItemList items={leadership} />
            </Section>
            <Section id="teaching" title="Teaching & tutoring">
                <ItemList items={teaching} />
            </Section>
            <Section id="volunteering" title="Volunteering & community">
                <ItemList items={volunteering} columns />
            </Section>
            <Section id="training" title="Industrial training">
                <ItemList items={training} />
            </Section>
            <Section id="programming" title="Competitive programming">
                <ItemList items={competitiveProgramming} columns />
            </Section>
            <Section id="certifications" title="Certifications">
                <ItemList items={certifications} />
            </Section>
        </PageShell>
    );
}
