'use client';

import Link from 'next/link';
import { FiFacebook, FiInstagram, FiYoutube, FiTwitter } from 'react-icons/fi';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      {/* Newsletter Strip */}
      <div className={styles.newsletterStrip}>
        <div className={styles.container}>
          <div className={styles.newsletterContent}>
            <h2 className={styles.newsletterTitle}>Stay Connected</h2>
            <p className={styles.newsletterDesc}>Subscribe to our newsletter for the latest updates, events, and sermons.</p>
          </div>
          <form className={styles.newsletterForm} onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className={styles.newsletterInput}
              required
            />
            <button type="submit" className="btn btn-primary">Subscribe</button>
          </form>
        </div>
      </div>

      {/* Main Footer */}
      <div className={styles.mainFooter}>
        <div className={styles.container}>
          <div className={styles.footerGrid}>
            
            {/* Brand Column */}
            <div className={styles.footerBrand}>
              <Link href="/" className={styles.footerLogo}>
                VICTORY TABERNACLE CITY
              </Link>
              <p className={styles.footerTagline}>
                Transforming lives and building a community of faith, hope, and love.
              </p>
              <div className={styles.socialLinks}>
                <a href="#" aria-label="Facebook"><FiFacebook size={24} /></a>
                <a href="#" aria-label="Instagram"><FiInstagram size={24} /></a>
                <a href="#" aria-label="YouTube"><FiYoutube size={24} /></a>
                <a href="#" aria-label="Twitter"><FiTwitter size={24} /></a>
              </div>
            </div>

            {/* Quick Links */}
            <div className={styles.footerLinksGroup}>
              <h4 className={styles.footerLinksTitle}>About Us</h4>
              <ul className={styles.footerLinks}>
                <li><Link href="/about">Our Story</Link></li>
                <li><Link href="/about#leadership">Leadership</Link></li>
                <li><Link href="/about#beliefs">What We Believe</Link></li>
                <li><Link href="/location">Contact Us</Link></li>
              </ul>
            </div>

            <div className={styles.footerLinksGroup}>
              <h4 className={styles.footerLinksTitle}>Ministries</h4>
              <ul className={styles.footerLinks}>
                <li><Link href="/ministries/sunday-school">Sunday School</Link></li>
                <li><Link href="/ministries/youth">Youth Ministry</Link></li>
                <li><Link href="/ministries/choir">Choir</Link></li>
                <li><Link href="/ministries/outreach">Outreach</Link></li>
              </ul>
            </div>

            {/* Visit Us */}
            <div className={styles.footerLinksGroup}>
              <h4 className={styles.footerLinksTitle}>Visit Us</h4>
              <p className={styles.footerText}>
                123 Victory Way,<br />
                City, State 12345
              </p>
              <h4 className={styles.footerLinksTitle} style={{ marginTop: '1.5rem' }}>Service Times</h4>
              <p className={styles.footerText}>
                Sundays at 9:00 AM & 11:30 AM<br />
                Wednesdays at 7:00 PM
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* Copyright Strip */}
      <div className={styles.copyrightStrip}>
        <div className={styles.container}>
          <div className={styles.copyrightContent}>
            <p>&copy; {new Date().getFullYear()} Victory Tabernacle City. All rights reserved.</p>
            <div className={styles.legalLinks}>
              <Link href="#privacy">Privacy Policy</Link>
              <Link href="#terms">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
