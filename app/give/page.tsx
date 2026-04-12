'use client';

import { motion } from 'framer-motion';
import styles from './page.module.css';
import { FiGlobe, FiMail, FiSmartphone } from 'react-icons/fi';

const givingMethods = [
  {
    icon: <FiGlobe />,
    title: 'Give Online',
    text: 'Safe and secure online giving via Pushpay. Set up one-time or recurring gifts.',
    buttonText: 'Give Online'
  },
  {
    icon: <FiSmartphone />,
    title: 'Text to Give',
    text: 'Text any amount to 84321 to give to Victory Tabernacle City. It’s fast and easy.',
    buttonText: 'Text to Give'
  },
  {
    icon: <FiMail />,
    title: 'Mail a Check',
    text: 'Victory Tabernacle City\nPO Box 12345\nTulsa, OK 74101',
    buttonText: 'Get Address'
  }
];

export default function GivePage() {
  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <div className={styles.container}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className={styles.title}>
              Your Generosity Is <br />
              <span className={styles.highlight}>Transforming Lives</span>
            </h1>
            <p style={{ fontSize: '1.25rem', color: '#666', maxWidth: '600px', margin: '0 auto' }}>
                Thank you for your faithful support of Victory Tabernacle City. 
                Your giving makes our mission possible.
            </p>
          </motion.div>
        </div>
      </section>

      <section className={styles.givingSection}>
        <div className={styles.container}>
          <div className={styles.methodsGrid}>
            {givingMethods.map((method, index) => (
              <motion.div
                key={method.title}
                className={styles.methodCard}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className={styles.methodIcon}>{method.icon}</div>
                <h2 className={styles.methodTitle}>{method.title}</h2>
                <p className={styles.methodText}>{method.text}</p>
                <button className="btn btn-primary cta">{method.buttonText}</button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.scriptBanner}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
              <h2 className={styles.scriptText}>Represent</h2>
              <p style={{ textTransform: 'uppercase', letterSpacing: '0.3em', marginTop: '1rem', fontSize: '0.875rem' }}>
                  The Heart of our House
              </p>
          </motion.div>
      </section>

      <section style={{ padding: '6rem 2rem', textAlign: 'center' }}>
          <div className={styles.container}>
              <h2 style={{ fontSize: '2rem', fontWeight: 900, marginBottom: '2rem', textTransform: 'uppercase' }}>Frequently Asked Questions</h2>
              <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'left' }}>
                  {[
                      { q: 'Is my giving tax-deductible?', a: 'Yes, Victory Tabernacle City is a 501(c)(3) non-profit organization.' },
                      { q: 'Can I set up recurring giving?', a: 'Absolutely. When you give online, you can select the frequency of your gift.' }
                  ].map((faq, i) => (
                      <div key={i} style={{ marginBottom: '2rem', borderBottom: '1px solid #eee', paddingBottom: '2rem' }}>
                          <h3 style={{ fontSize: '1.125rem', fontWeight: 700, marginBottom: '0.5rem' }}>{faq.q}</h3>
                          <p style={{ color: '#666' }}>{faq.a}</p>
                      </div>
                  ))}
              </div>
          </div>
      </section>
    </main>
  );
}
