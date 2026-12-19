/** Sumber tunggal identitas Bitara Dev: URL, kontak resmi, dan media sosial. */
export const SITE_URL = 'https://bitaradev.web.id';
export const SITE_NAME = 'Bitara Dev';

export const CONTACT = {
    whatsappNumber: '6283136863620',
    whatsappDisplay: '+62 831 3686 3620',
    telephone: '+6283136863620',
    email: 'bitaradev@gmail.com',
} as const;

export const SOCIALS = [
    { label: 'TikTok', href: 'https://tiktok.com/@bitara.dev' },
    { label: 'Instagram', href: 'https://instagram.com/bitara.dev' },
    { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61583968942990' },
] as const;

export const absoluteUrl = (path = '/') => `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;

export const whatsappUrl = (message?: string) =>
    `https://wa.me/${CONTACT.whatsappNumber}${message ? `?text=${encodeURIComponent(message)}` : ''}`;

export const mailtoUrl = (subject?: string) =>
    `mailto:${CONTACT.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;

/** Ganti placeholder {nama} pada teks kamus. */
export const fill = (template: string, values: Record<string, string | number>) =>
    template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? `{${key}}`));
