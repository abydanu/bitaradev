import React from 'react';
import { motion } from 'framer-motion';
import { testimoniData } from '@/app/data/testimoniData';
import TestimoniCard from '../ui/TestimoniCard';
import { RateReview } from '@mui/icons-material';
import { useLanguage } from '../providers/LanguageProvider';

const TestimonialsSection: React.FC = () => {
  const { t } = useLanguage();
  const ts = t.testimonials;
  const firstRow = [...testimoniData, ...testimoniData];
  const secondRow = [...[...testimoniData].reverse(), ...[...testimoniData].reverse()];

  return (
    <section className="py-24 relative overflow-hidden scroll-mt-9" id='testimoni'>
      <div className="max-w-7xl md:max-w-10/12 mx-auto px-4 mb-14 grid gap-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-bitara-primary/20 bg-surface/70 py-1 pl-1 pr-4">
                        <span className="flex size-7 items-center justify-center rounded-full bg-bitara-so-dark text-white">
                            <RateReview sx={{ fontSize: 15 }} aria-hidden="true" />
                        </span>
                        <span className="text-xs sm:text-sm font-semibold tracking-tight text-brand-ink">{ts.badge}</span>
                    </div>
          <h2 className="mt-5 text-4xl sm:text-5xl font-bold tracking-[-0.035em] text-ink leading-[1.08] [text-balance]">
            {ts.titleBefore} <span className="bg-linear-to-r from-bitara-primary via-bitara-primary to-bitara-dark bg-clip-text text-transparent">{ts.titleHighlight}</span>
          </h2>
        </div>
        <p className="max-w-md text-[15px] sm:text-lg text-ink-soft leading-relaxed lg:col-span-5 lg:justify-self-end">
          {ts.description}
        </p>
      </div>

      {/* Tepi memudar lewat mask, jadi background halaman tetap tembus */}
      <div className="space-y-8 overflow-hidden py-4 [mask-[linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <motion.div
          className="flex"
          animate={{ x: [0, -2000] }}
          transition={{ x: { repeat: Infinity, repeatType: "loop", duration: 40, ease: "linear" } }}
        >
          {firstRow.map((testimonial, index) => (
            <TestimoniCard key={`first-${index}`} testimonial={testimonial} />
          ))}
        </motion.div>

        <motion.div
          className="flex"
          animate={{ x: [-2000, 0] }}
          transition={{ x: { repeat: Infinity, repeatType: "loop", duration: 40, ease: "linear" } }}
        >
          {secondRow.map((testimonial, index) => (
            <TestimoniCard key={`second-${index}`} testimonial={testimonial} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;