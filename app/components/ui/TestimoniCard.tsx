import type { Testimonial } from '@/app/data/testimoniData';
import { Star } from '@mui/icons-material';
import { useLanguage } from '../providers/LanguageProvider';

const TestimoniCard = ({ testimonial }: { testimonial: Testimonial }) => {
    const { t } = useLanguage();
    const { text, author } = t.testimonials.items[testimonial.key];

    return (
        <div className="bg-surface rounded-2xl p-4 md:p-8 shadow-sm min-w-[400px] mx-4">
            <div className="flex gap-1 mb-4" role="img" aria-label={`${t.testimonials.rating} ${testimonial.rating} ${t.testimonials.ratingOf}`}>
                {[...Array(5)].map((_, i) => (
                    <Star
                        key={i}
                        aria-hidden="true"
                        className={`w-5 h-5 ${i < testimonial.rating ? 'fill-yellow-400 text-yellow-400' : 'text-line'
                            }`}
                    />
                ))}
            </div>
            <p className="text-ink-soft italic mb-6 leading-relaxed text-[15px] md:text-base">{text}</p>
            <div>
                <p className="font-semibold text-ink">{author}</p>
            </div>
        </div>
    )
}

export default TestimoniCard;