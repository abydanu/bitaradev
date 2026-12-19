import type { Metadata } from 'next';
import HomeClient from './components/HomeClient';
import JsonLd from './components/seo/JsonLd';
import { baseOpenGraph, homeGraph } from './lib/seo';

export const metadata: Metadata = {
  alternates: { canonical: 'https://bitaradev.web.id/' },
  openGraph: { ...baseOpenGraph, url: '/' },
};

export default function Page() {
  return (
    <>
      <JsonLd data={homeGraph()} />
      <HomeClient />
    </>
  );
}