import type { Metadata } from 'next';
import HomeClient from '@/app/components/HomeClient';
import JsonLd from '@/app/components/seo/JsonLd';
import { getPortfolioList, getPricingPackages, getStatistics } from '@/app/lib/cms/queries';
import { baseOpenGraph, homeGraph } from '@/app/lib/seo';

export const metadata: Metadata = {
  alternates: { canonical: 'https://bitaradev.web.id/' },
  openGraph: { ...baseOpenGraph, url: '/' },
};

export default async function Page() {
  const [stats, packages, portfolio] = await Promise.all([getStatistics(), getPricingPackages(), getPortfolioList()]);

  return (
    <>
      <JsonLd data={homeGraph()} />
      <HomeClient stats={stats} packages={packages} portfolio={portfolio} />
    </>
  );
}