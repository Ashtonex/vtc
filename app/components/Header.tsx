'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';
import styles from './Header.module.css';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const ministries = [
    "Sunday School",
    "Sound and Media",
    "Choir",
    "Men's",
    "Ladies",
    "Young Adults",
    "Hospitality"
  ];

  return (
    <>
      <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
        <div className={styles.container}>
          <Link href="/" className={styles.logo}>
            <img src="/logo.png" alt="Victory Tabernacle City Logo" height="40" />
          </Link>

          <nav className={styles.desktopNav}>
            <Link href="#about" className={styles.navLink}>About</Link>
            <div className={styles.dropdown}>
              <span className={styles.navLink}>Ministries</span>
              <div className={styles.dropdownContent}>
                {ministries.map(m => (
                  <Link key={m} href={`#ministries`} className={styles.dropdownItem}>{m}</Link>
                ))}
              </div>
            </div>
            <Link href="#sermons" className={styles.navLink}>Sermons</Link>
            <Link href="#events" className={styles.navLink}>Events</Link>
            <Link href="#give" className="btn btn-primary" style={{ padding: '0.75rem 1.5rem', fontSize: '0.875rem' }}>Give Now</Link>
          </nav>

          <button className={styles.mobileMenuBtn} onClick={toggleMenu} aria-label="Toggle menu">
            {isMobileMenuOpen ? <FiX size={28} /> : <FiMenu size={28} />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className={styles.mobileNavOverlay}
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
          >
            <nav className={styles.mobileNav}>
              <Link href="#about" onClick={toggleMenu}>About</Link>
              <div className={styles.mobileMinistriesSection}>
                <h3>Ministries</h3>
                {ministries.map(m => (
                  <Link key={m} href={`#ministries`} onClick={toggleMenu}>{m}</Link>
                ))}
              </div>
              <Link href="#sermons" onClick={toggleMenu}>Sermons</Link>
              <Link href="#events" onClick={toggleMenu}>Events</Link>
              <Link href="#give" onClick={toggleMenu} className={styles.mobileGiveBtn}>Give Now</Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
