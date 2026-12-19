'use client';

import { useState } from 'react';
import HelpOutline from '@mui/icons-material/HelpOutline';
import { faqGraph, serializeJsonLd } from '@/app/lib/seo';
import { whatsappUrl } from '@/app/lib/site';
import { useLanguage } from '../providers/LanguageProvider';
import SectionHeading from '../ui/SectionHeading';

const FaqSection = () => {
    const { t } = useLanguage();
    const faq = t.faq;
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqGraph()) }} />
            <div className="max-w-7xl mx-auto grid gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
                <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
                    <SectionHeading
                        id="faq-heading"
                        icon={<HelpOutline sx={{ fontSize: 15 }} aria-hidden="true" />}
                        badge={faq.badge}
                        title={faq.title}
                        description={faq.description}
                    />
                    <a
                        href={whatsappUrl(faq.waMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-bitara-primary/50 hover:text-bitara-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bitara-primary/40"
                    >
                        {faq.contactCta}
                        <span aria-hidden="true">↗</span>
                    </a>
                </div>

                <div className="lg:col-span-8 divide-y divide-line border-y border-line">
                    {faq.items.map((item, index) => {
                        const isOpen = openIndex === index;
                        const buttonId = `faq-question-${index}`;
                        const panelId = `faq-answer-${index}`;

                        return (
                            <div key={item.q}>
                                <h3>
                                    <button
                                        id={buttonId}
                                        type="button"
                                        aria-expanded={isOpen}
                                        aria-controls={panelId}
                                        onClick={() => setOpenIndex(isOpen ? null : index)}
                                        className="flex w-full items-center justify-between gap-6 px-1 py-5 text-left text-base sm:text-lg font-semibold text-ink transition-colors hover:text-bitara-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-bitara-primary sm:px-2"
                                    >
                                        <span>{item.q}</span>
                                        <span
                                            aria-hidden="true"
                                            className={`flex size-8 shrink-0 items-center justify-center rounded-full border border-line text-lg leading-none transition-transform duration-300 motion-reduce:transition-none ${
                                                isOpen ? 'rotate-45 bg-bitara-so-dark text-white' : 'text-ink-soft'
                                            }`}
                                        >
                                            +
                                        </span>
                                    </button>
                                </h3>
                                <div
                                    id={panelId}
                                    role="region"
                                    aria-labelledby={buttonId}
                                    inert={!isOpen}
                                    className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
                                        isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                                    }`}
                                >
                                    <div className="overflow-hidden">
                                        <p className="max-w-3xl px-1 pb-6 text-[15px] leading-relaxed text-ink-soft sm:px-2">{item.a}</p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default FaqSection;
