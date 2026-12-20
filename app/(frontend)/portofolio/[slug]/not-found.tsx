import type { Metadata } from 'next';
import PageShell from '@/app/components/layout/PageShell';
import NotFoundContent from '@/app/components/portfolio/NotFoundContent';

export const metadata: Metadata = {
  title: 'Proyek tidak ditemukan',
  robots: { index: false, follow: false },
};

export default function PortfolioNotFound() {
  return (
    <PageShell>
      <NotFoundContent variant="project"/>
    </PageShell>
  );
}
