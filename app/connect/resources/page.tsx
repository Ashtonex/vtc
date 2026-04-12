'use client';

import { motion } from 'framer-motion';

export default function ResourcesPage() {
  return (
    <main style={{ minHeight: '100vh', paddingTop: 'var(--header-height)', backgroundColor: '#000', color: '#fff' }}>
      <section style={{ padding: '8rem 2rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: 'clamp(3rem, 10vw, 6rem)', fontWeight: 900, textTransform: 'uppercase' }}>Resources</h1>
        <p style={{ fontSize: '1.25rem', color: '#888', maxWidth: '600px', margin: '0 auto' }}>
            Tools to help you grow in your walk with God.
        </p>
      </section>
      <section style={{ padding: '4rem 2rem' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
              <p style={{ color: '#666' }}>Coming Soon: Bible Study Guides, Podcasts, and Books.</p>
          </div>
      </section>
    </main>
  );
}
