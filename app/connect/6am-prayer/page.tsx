'use client';

import { motion } from 'framer-motion';

export default function PrayerPage() {
  return (
    <main style={{ minHeight: '100vh', paddingTop: 'var(--header-height)', backgroundColor: '#000', color: '#fff' }}>
      <section style={{ padding: '8rem 2rem', textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <span style={{ color: 'var(--tc-orange)', fontWeight: 800, letterSpacing: '0.2em', textTransform: 'uppercase' }}>Daily Community</span>
          <h1 style={{ fontSize: 'clamp(3rem, 10vw, 6rem)', fontWeight: 900, textTransform: 'uppercase', margin: '1rem 0' }}>6AM Prayer</h1>
          <p style={{ fontSize: '1.25rem', color: '#888', maxWidth: '600px', margin: '0 auto 3rem' }}>
            Shift your perspective and start your day in the presence of God with our church family.
          </p>
          <button className="btn btn-primary">Join the Call</button>
        </motion.div>
      </section>

      <section style={{ padding: '4rem 2rem', borderTop: '1px solid #222' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem' }}>
              <div>
                  <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '1rem' }}>WHEN</h2>
                  <p style={{ color: '#888', fontSize: '1.125rem' }}>Every Monday - Friday at 6:00 AM Central Standard Time.</p>
              </div>
              <div>
                  <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '1rem' }}>WHERE</h2>
                  <p style={{ color: '#888', fontSize: '1.125rem' }}>Live on YouTube and our mobile app. Join from anywhere in the world.</p>
              </div>
          </div>
      </section>
    </main>
  );
}
