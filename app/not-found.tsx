import type { Metadata } from 'next';
import PageShell from './components/layout/PageShell';
import NotFoundContent from './components/portfolio/NotFoundContent';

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
