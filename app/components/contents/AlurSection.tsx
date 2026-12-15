import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Rule } from '@mui/icons-material';
import type { Dictionary } from '@/app/i18n/dictionaries';
import { useLanguage } from '../providers/LanguageProvider';

type StepKey = keyof Dictionary['process']['steps'];

const processStepKeys: { id: number; key: StepKey }[] = [
    { id: 1, key: 'discovery' },
    { id: 2, key: 'design' },
    { id: 3, key: 'development' },
    { id: 4, key: 'testing' },
];

const finalStepKeys: { id: number; key: StepKey }[] = [
    { id: 5, key: 'launch' },
    { id: 6, key: 'support' },
];

const ProcessSection: React.FC = () => {
    const { t } = useLanguage();
    const pr = t.process;
    const processSteps = processStepKeys.map(({ id, key }) => ({ id, ...pr.steps[key] }));
    const finalSteps = finalStepKeys.map(({ id, key }) => ({ id, ...pr.steps[key] }));

    const stepVariants = {
        hidden: { opacity: 0, y: 40 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: "easeOut" as const }
        }
    };

    return (
        <div className="px-4 py-24 scroll-mt-11" id='alur-kerja'>
            <div className="max-w-7xl md:max-w-10/12 mx-auto">
                <div className="grid gap-12 lg:grid-cols-12">
                    <motion.div
                        className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="inline-flex items-center gap-2 rounded-full border border-bitara-primary/20 bg-surface/70 py-1 pl-1 pr-4">
                        <span className="flex size-7 items-center justify-center rounded-full bg-bitara-so-dark text-white">
                            <Rule sx={{ fontSize: 15 }} aria-hidden="true" />
                        </span>
                        <span className="text-xs sm:text-sm font-semibold tracking-tight text-brand-ink">{pr.badge}</span>
                    </div>
                        <h2 className="mt-5 text-4xl sm:text-5xl font-bold tracking-[-0.035em] text-ink leading-[1.08] [text-balance]">
                            {pr.titleBefore}{' '}
                            <span className="bg-linear-to-r from-bitara-primary via-bitara-primary to-bitara-dark bg-clip-text text-transparent">
                                {pr.titleHighlight}
                            </span>
                        </h2>
                        <p className="mt-5 max-w-md text-[15px] sm:text-lg text-ink-soft leading-relaxed">
                            {pr.description}
                        </p>
                    </motion.div>

                    <ol className="relative space-y-6 lg:col-span-7">
                        <span aria-hidden="true" className="absolute bottom-6 left-5 top-6 w-px bg-linear-to-b from-bitara-primary to-bitara-primary/10 sm:left-6" />
                        {processSteps.map((step) => (
                            <motion.li
                                key={step.id}
                                className="relative flex gap-4 sm:gap-6"
                                variants={stepVariants}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, amount: 0.3 }}
                            >
                                <span className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full bg-bitara-so-dark font-bold text-white ring-4 ring-bitara-primary/20 sm:size-12">
                                    {step.id}
                                </span>
                                <div className="min-w-0 flex-1 rounded-3xl border border-line bg-surface/80 p-6 shadow-[0_20px_50px_-30px_rgba(58,171,219,0.6)] backdrop-blur sm:p-8">
                                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-ink">{step.title}</h3>
                                    <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-ink-soft">{step.description}</p>
                                    <ul className="mt-6 space-y-2.5 border-t border-bitara-primary/15 pt-5">
                                        {('features' in step ? step.features : []).map((feature) => (
                                            <li key={feature} className="flex items-start gap-2.5 text-sm font-medium text-ink">
                                                <CheckCircle className="shrink-0 text-bitara-primary" sx={{ fontSize: 20 }} />
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.li>
                        ))}
                    </ol>
                </div>

                <div className="mt-12 grid gap-6 md:grid-cols-2">
                    {finalSteps.map((step) => (
                        <motion.div
                            key={step.id}
                            className="relative overflow-hidden rounded-3xl bg-bitara-so-dark p-8 sm:p-10"
                            variants={stepVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                        >
                            <span aria-hidden="true" className="absolute -top-4 right-4 text-[9rem] font-black leading-none text-bitara-primary/15">
                                {step.id}
                            </span>
                            <span className="flex size-12 items-center justify-center rounded-full bg-bitara-primary font-bold text-bitara-so-dark">
                                {step.id}
                            </span>
                            <h3 className="mt-8 text-2xl font-bold tracking-tight text-white">{step.title}</h3>
                            <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-gray-300">{step.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProcessSection;