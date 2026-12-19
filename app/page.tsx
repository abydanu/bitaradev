'use client';

import Navbar from './components/ui/Navbar';
import HeroSection from './components/contents/HeroSection';
import StatisticSection from './components/contents/StatisticSection';
import LayananSection from './components/contents/LayananSection';
import PaketSection from './components/contents/PaketSection';
import PortofolioSection from './components/contents/PortofolioSection';
import ProcessSection from './components/contents/AlurSection';
import TestimonialSection from './components/contents/TestimoniSection';
import FaqSection from './components/contents/FaqSection';
import Footer from './components/ui/Footer';
import styles from './page-background.module.css';


const page = () => {
  return (
    <>
      <div className="min-h-screen w-full relative isolate scroll-smooth">
        <div aria-hidden="true" className={styles.background}>
          <div className={styles.beam} />
          <div className={`${styles.arc} ${styles.heroBack}`} />
          <div className={`${styles.arc} ${styles.heroMid}`} />
          <div className={`${styles.arc} ${styles.heroFront}`} />
          <div className={`${styles.arc} ${styles.services}`} />
          <div className={`${styles.arc} ${styles.pricing}`} />
          <div className={`${styles.arc} ${styles.portfolio}`} />
          <div className={`${styles.arc} ${styles.process}`} />
          <div className={`${styles.arc} ${styles.voices}`} />
          <div className={`${styles.arc} ${styles.footerBack}`} />
          <div className={`${styles.arc} ${styles.footerFront}`} />
        </div>
        <Navbar />
        <HeroSection />
        <StatisticSection />
        <LayananSection />
        <PaketSection />
        <PortofolioSection />
        <ProcessSection />
        <TestimonialSection />
        <FaqSection />
        <Footer />
      </div>

    </>
  );
};

export default page;