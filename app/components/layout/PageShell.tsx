import type { ReactNode } from 'react';
import Navbar from '../ui/Navbar';
import Footer from '../ui/Footer';
import styles from '@/app/page-background.module.css';

export default function PageShell({ children }: { children: ReactNode }) {
    return (
        <div className="min-h-screen w-full relative isolate">
            <div aria-hidden="true" className={styles.background}>
                <div className={styles.beam} />
                <div className={`${styles.arc} ${styles.footerBack}`} />
                <div className={`${styles.arc} ${styles.footerFront}`} />
            </div>
            <Navbar />
            <main>{children}</main>
            <Footer />
        </div>
    );
}
