import type { Metadata } from "next";

import { ImagingCard } from "@/components/ImagingCard";
import { PageShell } from "@/components/PageShell";
import { Section } from "@/components/Section";
import { imagingPapers, imagingProjects } from "@/content/imaging";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
    title: `Medical imaging · ${profile.name}`,
    description:
        "Medical imaging research by Sabik Aftahee: chest X-ray report generation, lung and colon cancer, brain tumors, skin lesions and the hippocampus.",
};

export default function MedicalImagingPage() {
    return (
        <PageShell
            current="medical-imaging"
            title="Medical imaging"
            intro="Models that read X-rays, tissue slides, MRI scans and skin photos, and ways to check whether their answers rest on what the image shows."
        >
            <Section id="papers" title="Papers">
                <div className="grid gap-6 md:grid-cols-2">
                    {imagingPapers.map((p) => (
                        <ImagingCard key={p.pubId} entry={p} />
                    ))}
                </div>
            </Section>
            <Section id="projects" title="Independent projects">
                <div className="grid gap-6 md:grid-cols-2">
                    {imagingProjects.map((p) => (
                        <ImagingCard key={p.id} entry={p} />
                    ))}
                </div>
            </Section>
        </PageShell>
    );
}
