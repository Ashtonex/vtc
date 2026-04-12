'use client';

import { motion } from 'framer-motion';

export default function LocationPage() {
  return (
    <main style={{ minHeight: '100vh', paddingTop: 'var(--header-height)', backgroundColor: '#fff', color: '#000' }}>
      <section style={{ padding: '8rem 2rem', textAlign: 'center', backgroundColor: 'var(--tc-off-black)', color: '#fff' }}>
        <h1 style={{ fontSize: 'clamp(2.5rem, 8vw, 5rem)', fontWeight: 900, textTransform: 'uppercase' }}>Join Us <span style={{ color: 'var(--tc-orange)' }}>In Person</span></h1>
        <p style={{ fontSize: '1.25rem', color: '#888', maxWidth: '600px', margin: '0 auto' }}>
            We can't wait to welcome you home.
        </p>
      </section>
      
      <section style={{ padding: '6rem 2rem' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem' }}>
              <div>
                  <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '1.5rem', textTransform: 'uppercase' }}>Tulsa Campus</h2>
                  <p style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>123 Victory Lane<br />Tulsa, OK 74101</p>
                  <p style={{ color: 'var(--tc-orange)', fontWeight: 700 }}>Sunday Services: 9:00 AM & 11:30 AM</p>
              </div>
              <div>
                  <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '1.5rem', textTransform: 'uppercase' }}>Online Campus</h2>
                  <p style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Every Sunday at 11:30 AM CST</p>
                  <button className="btn btn-primary">Join Live</button>
              </div>
          </div>
      </section>
    </main>
  );
}
