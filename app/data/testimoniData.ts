import type { Dictionary } from '@/app/i18n/dictionaries';

export interface Testimonial {
    id: number;
    key: keyof Dictionary['testimonials']['items'];
    rating: number;
}

export const testimoniData: Testimonial[] = [
    { id: 1, key: 'hr', rating: 5 },
    { id: 2, key: 'rental', rating: 5 },
    { id: 3, key: 'marketing', rating: 5 },
    { id: 4, key: 'owner', rating: 5 },
    { id: 5, key: 'village', rating: 5 },
];
