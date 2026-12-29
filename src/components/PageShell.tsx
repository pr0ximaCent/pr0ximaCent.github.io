import { type PageKey, SiteHeader } from "@/components/SiteHeader";
import { profile } from "@/content/profile";
import { getAssets } from "@/lib/files";

/** Layout for the secondary pages: header, title and intro, the page's sections, and a short footer. */
export function PageShell({
    current,
    title,
    intro,
    children,
}: {
    current: PageKey;
    title: string;
    intro: string;
    children: React.ReactNode;
}) {
    const { cvHref } = getAssets();
    return (
        <>
            <SiteHeader cvHref={cvHref} current={current} />
            <main id="main" className="mx-auto max-w-[1080px] px-5 sm:px-8">
                <div className="pt-12 pb-12 sm:pt-16 sm:pb-16">
                    <h1 className="font-serif text-[clamp(2.2rem,5vw,3.1rem)] leading-tight font-medium tracking-[-0.015em]">
                        {title}
                    </h1>
                    <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-2">{intro}</p>
                </div>
                {children}
                <footer className="border-t border-rule py-12 text-[15px] text-ink-2">
                    <a className="link [overflow-wrap:anywhere]" href={`mailto:${profile.email}`}>
                        {profile.email}
                    </a>
                </footer>
            </main>
        </>
    );
}
