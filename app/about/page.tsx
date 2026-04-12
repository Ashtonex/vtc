'use client';

import { motion } from 'framer-motion';
import styles from './page.module.css';

const visionItems = [
  {
    title: 'Mission',
    text: 'We exist to reach people with the life-giving message of Jesus that they might become fully devoted followers of Christ.',
    label: 'OUR MISSION'
  },
  {
    title: 'Vision',
    text: 'To see our city transformed by the power of God, one life at a time, through authentic community and spiritual growth.',
    label: 'OUR VISION'
  }
];

const leaders = [
  {
    name: 'Pastor Michael Todd',
    role: 'Lead Pastor',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop'
  },
  {
    name: 'Pastor Natalie Todd',
    role: 'Co-Lead Pastor',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop'
  }
];

export default function AboutPage() {
  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <div className={styles.container}>
          <motion.div 
            className={styles.missionStatement}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className={styles.missionH1}>
              WE EXIST TO 
              <span className={styles.scriptWord}>Represent</span>
              GOD TO THE LOST AND FOUND FOR TRANSFORMATION IN CHRIST.
            </h1>
          </motion.div>
        </div>
      </section>

      <section className={styles.contentSection}>
        <div className={styles.container}>
          <div className={styles.visionGrid}>
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                <img 
                    src="https://images.unsplash.com/photo-1510525009512-ad7fc13eefab?q=80&w=2773&auto=format&fit=crop" 
                    alt="Worship" 
                    style={{ width: '100%', borderRadius: '1rem', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
                />
            </motion.div>
            <div>
              {visionItems.map((item, index) => (
                <motion.div 
                    key={item.title} 
                    style={{ marginBottom: '4rem' }}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                >
                  <span className={styles.sectionLabel}>{item.label}</span>
                  <h2 className={styles.sectionTitle}>{item.title}</h2>
                  <p className={styles.sectionText}>{item.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.leadershipSection}>
        <div className={styles.container}>
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                <span className={styles.sectionLabel}>MEET OUR TEAM</span>
                <h2 className={styles.sectionTitle}>Our Lead Pastors</h2>
            </div>
            
            <div className={styles.leadershipGrid}>
                {leaders.map((leader, index) => (
                    <motion.div 
                        key={leader.name} 
                        className={styles.leaderCard}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.2 }}
                    >
                        <div className={styles.leaderImageWrapper}>
                            <img src={leader.image} alt={leader.name} className={styles.leaderImage} />
                        </div>
                        <h3 className={styles.leaderName}>{leader.name}</h3>
                        <p className={styles.leaderRole}>{leader.role}</p>
                    </motion.div>
                ))}
            </div>
        </div>
      </section>

      <section style={{ padding: '8rem 2rem', textAlign: 'center', backgroundColor: 'var(--tc-black)', color: '#fff' }}>
         <motion.h2 
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 900, marginBottom: '2rem' }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
         >
            READY TO JOIN THE <span style={{ color: 'var(--tc-orange)' }}>MOVEMENT?</span>
         </motion.h2>
         <a href="/location" className="btn btn-primary">Find a Campus</a>
      </section>
    </main>
  );
}
