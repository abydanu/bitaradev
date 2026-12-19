import type { ReactNode } from 'react';

interface SectionHeadingProps {
    id: string;
    icon: ReactNode;
    badge: string;
    title: ReactNode;
    description?: string;
}

/** Judul section: badge kecil, H2, dan deskripsi. Dipakai ulang oleh section homepage. */
const SectionHeading = ({ id, icon, badge, title, description }: SectionHeadingProps) => (
    <>
        <div className="inline-flex items-center gap-2 rounded-full border border-bitara-primary/20 bg-surface/70 py-1 pl-1 pr-4">
            <span className="flex size-7 items-center justify-center rounded-full bg-bitara-so-dark text-white">{icon}</span>
            <span className="text-xs sm:text-sm font-semibold tracking-tight text-brand-ink">{badge}</span>
        </div>
        <h2 id={id} className="mt-5 text-4xl sm:text-5xl font-bold tracking-[-0.035em] text-ink leading-[1.08] text-balance">
            {title}
        </h2>
        {description && (
            <p className="mt-5 max-w-md text-[15px] sm:text-lg text-ink-soft leading-relaxed">{description}</p>
        )}
    </>
);

export const Highlight = ({ children }: { children: ReactNode }) => (
    <span className="bg-linear-to-r from-bitara-primary via-bitara-primary to-bitara-dark bg-clip-text text-transparent">
        {children}
    </span>
);

export default SectionHeading;
