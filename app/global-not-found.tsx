import "./(frontend)/globals.css";
import type { Metadata } from "next";
import PageShell from "@/app/components/layout/PageShell";
import RootShell from "@/app/components/layout/RootShell";
import NotFoundContent from "@/app/components/portfolio/NotFoundContent";

export const metadata: Metadata = {
  title: "Halaman tidak ditemukan | Bitara Dev",
  robots: { index: false, follow: false },
};

/** 404 untuk URL yang tidak cocok dengan route mana pun (aplikasi punya dua root layout). */
export default function GlobalNotFound() {
  return (
    <RootShell>
      <PageShell>
        <NotFoundContent />
      </PageShell>
    </RootShell>
  );
}