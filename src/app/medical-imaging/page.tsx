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
    const [lead, ...papers] = imagingPapers;
    return (
        <PageShell
            current="medical-imaging"
            title="Medical imaging"
            intro="Models that read X-rays, tissue slides, MRI scans and skin photos, and ways to check whether their answers rest on what the image shows."
        >
            <Section id="papers" title="Papers">
                <ImagingCard entry={lead} wide />
                <div className="mt-16 grid gap-x-9 gap-y-16 border-t border-rule pt-14 md:grid-cols-2">
                    {papers.map((p) => (
                        <ImagingCard key={p.pubId} entry={p} />
                    ))}
                </div>
            </Section>
            <Section id="projects" title="Independent projects">
                <div className="grid gap-x-9 gap-y-16 md:grid-cols-2">
                    {imagingProjects.map((p) => (
                        <ImagingCard key={p.id} entry={p} />
                    ))}
                </div>
            </Section>
        </PageShell>
    );
}
