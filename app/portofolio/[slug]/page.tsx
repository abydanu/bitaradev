import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import JsonLd from '@/app/components/seo/JsonLd';
import PageShell from '@/app/components/layout/PageShell';
import PortfolioDetail from '@/app/components/portfolio/PortfolioDetail';
import { IMAGE_SIZE, getPortfolioBySlug, portfolioPath, portofolioData } from '@/app/data/portofolioData';
import { portfolioCopy, portfolioGraph, portfolioMetadataText } from '@/app/lib/seo';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return portofolioData.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getPortfolioBySlug(slug);
  if (!item) return { title: 'Proyek tidak ditemukan', robots: { index: false, follow: false } };

  const { title, description } = portfolioMetadataText(item);
  const alt = `Tampilan proyek ${portfolioCopy(item).title}`;
  const image = { url: item.image, width: IMAGE_SIZE.width, height: IMAGE_SIZE.height, alt };

  return {
    title,
    description,
    alternates: { canonical: portfolioPath(item.slug) },
    openGraph: {
      type: 'website',
      locale: 'id_ID',
      siteName: 'Bitara Dev',
      url: portfolioPath(item.slug),
      title: `${title} | Bitara Dev`,
      description,
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | Bitara Dev`,
      description,
      images: [item.image],
    },
  };
}

export default async function PortfolioPage({ params }: Props) {
  const { slug } = await params;
  const item = getPortfolioBySlug(slug);
  if (!item) notFound();

  return (
    <PageShell>
      <JsonLd data={portfolioGraph(item)} />
      <PortfolioDetail slug={item.slug} />
    </PageShell>
  );
}
