'use client';

import Navbar from './ui/Navbar';
import HeroSection from './contents/HeroSection';
import StatisticSection from './contents/StatisticSection';
import LayananSection from './contents/LayananSection';
import PaketSection from './contents/PaketSection';
import PortofolioSection from './contents/PortofolioSection';
import ProcessSection from './contents/AlurSection';
import TestimonialSection from './contents/TestimoniSection';
import FaqSection from './contents/FaqSection';
import Footer from './ui/Footer';
import styles from '../page-background.module.css';

const HomeClient = () => {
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

export default HomeClient;