import type { Metadata } from 'next';
import PageShell from '@/app/components/layout/PageShell';
import NotFoundContent from '@/app/components/portfolio/NotFoundContent';

export const metadata: Metadata = {
  title: 'Halaman tidak ditemukan',
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <PageShell>
      <NotFoundContent />
    </PageShell>
  );
}
