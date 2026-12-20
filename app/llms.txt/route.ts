import { portfolioPath } from '@/app/lib/cms/portofolio';
import { getPortfolioList } from '@/app/lib/cms/queries';
import { layananData } from '@/app/data/layananData';
import { dictionaries } from '@/app/i18n/dictionaries';
import { CONTACT, SITE_NAME, SOCIALS, absoluteUrl } from '@/app/lib/site';

const id = dictionaries.id;

export const dynamic = 'force-static';

export async function GET() {
  const portfolio = await getPortfolioList();

  const body = [
    `# ${SITE_NAME}`,
    '',
    `> ${id.meta.description}`,
    '',
    `${SITE_NAME} bekerja secara remote/online dan melayani klien di seluruh Indonesia. Tidak ada kantor fisik yang diiklankan.`,
    '',
    '## Halaman utama',
    `- [Beranda](${absoluteUrl('/')}): Layanan, paket, portofolio, alur kerja, testimoni, dan FAQ dalam satu halaman.`,
    '',
    '## Layanan',
    ...layananData.map(({ key }) => `- ${id.services.items[key].title}: ${id.services.items[key].desc}`),
    '',
    '## Studi kasus portofolio',
    ...portfolio.map((item) => `- [${item.title.id}](${absoluteUrl(portfolioPath(item.slug))}): ${item.description.id}`),
    '',
    '## Kontak resmi',
    `- Email: ${CONTACT.email}`,
    `- WhatsApp: ${CONTACT.whatsappDisplay}`,
    ...SOCIALS.map((social) => `- ${social.label}: ${social.href}`),
    '',
  ].join('\n');

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}