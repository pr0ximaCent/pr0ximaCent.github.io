/** A plain titled section. Used for the record on the home page and for every secondary page. */
export function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
    return (
        <section id={id} className="scroll-mt-28 border-t border-rule py-14 sm:py-20 lg:scroll-mt-20">
            <h2 className="font-serif text-[1.75rem] leading-tight tracking-tight">{title}</h2>
            <div className="mt-6">{children}</div>
        </section>
    );
}

export function SubHeading({ children }: { children: React.ReactNode }) {
    return <h3 className="text-[15px] font-semibold text-ink">{children}</h3>;
}
