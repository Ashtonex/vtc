'use client';

import { motion } from 'framer-motion';

export default function BaptismPage() {
  return (
    <main style={{ minHeight: '100vh', paddingTop: 'var(--header-height)', backgroundColor: '#fff', color: '#000' }}>
      <section style={{ padding: '8rem 2rem', textAlign: 'center', backgroundColor: '#f9f9f9' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span style={{ color: 'var(--tc-orange)', fontWeight: 800, letterSpacing: '0.2em', textTransform: 'uppercase' }}>Our Next Step</span>
          <h1 style={{ fontSize: 'clamp(3rem, 10vw, 6rem)', fontWeight: 900, textTransform: 'uppercase', margin: '1rem 0' }}>Baptism</h1>
          <p style={{ fontSize: '1.25rem', color: '#666', maxWidth: '600px', margin: '0 auto 3rem' }}>
            A public declaration of an inward transformation. 
            Celebrate your new life in Christ with your church family.
          </p>
          <button className="btn btn-primary">Sign Up for Baptism</button>
        </motion.div>
      </section>

      <section style={{ padding: '6rem 2rem' }}>
          <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
              <h2 style={{ fontSize: '2.5rem', fontWeight: 900, marginBottom: '2rem' }}>WHAT IS BAPTISM?</h2>
              <p style={{ fontSize: '1.125rem', lineHeight: '1.8', color: '#444' }}>
                  Baptism is the outward expression of the inward change that has occurred in your life. 
                  It is a public confession of your faith in Jesus Christ as your Savior and Lord. 
                  When you are immersed in the water, it symbolizes your identification with Christ in His death and burial. 
                  When you are raised out of the water, it symbolizes your identification with Christ in His resurrection.
              </p>
          </div>
      </section>
    </main>
  );
}
