'use client';

import { motion } from 'framer-motion';
import styles from './page.module.css';
import Link from 'next/link';

export default function Home() {
  return (
    <main className={styles.main}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroBackground}>
          <div className={styles.overlay}></div>
          <video 
            autoPlay 
            muted 
            loop 
            playsInline 
            className={styles.heroImage}
            poster="/banner.png"
          >
            {/* Placeholder video - replacing img with video for that TC feel */}
            <source src="https://player.vimeo.com/external/494252666.sd.mp4?s=729737033d97a48d05febcc5ce4007f358b9e569&profile_id=164&oauth2_token_id=57447761" type="video/mp4" />
          </video>
        </div>

        <div className={styles.heroContent}>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className={styles.heroTitle}>
              <span className={styles.titleLine}>Welcome To</span>
              <span className={styles.scriptLabel}>Victory Tabernacle City</span>
              <span className={`${styles.titleLine} ${styles.highlight}`}>Transformation Starts Here</span>
            </h1>
          </motion.div>

          <motion.div
            className={styles.heroCtas}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <Link href="/location" className="btn btn-primary">Join Us Online</Link>
            <Link href="/give" className="btn btn-secondary">Give Now</Link>
          </motion.div>
        </div>
      </section>

      {/* Latest Sermon Section */}
      <section id="sermons" className={styles.sermonSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <motion.h2
              className={styles.sectionTitle}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Latest <span className={styles.highlight}>Sermon</span>
            </motion.h2>
            <Link href="/sermons" className={styles.viewAllLink}>
              View All Sermons →
            </Link>
          </div>

          <motion.div
            className={styles.sermonCard}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className={styles.sermonThumbnailWrapper}>
              <iframe 
                width="100%" 
                height="100%" 
                src="https://www.youtube.com/embed/M8SU-vxr9oU?autoplay=0&controls=1" 
                title="Latest Sermon - Victory Tabernacle City" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                allowFullScreen
                style={{ position: 'absolute', top: 0, left: 0 }}
              ></iframe>
            </div>
            <div className={styles.sermonInfo}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                        <span className={styles.sermonDate}>Sunday, October 29</span>
                        <h3 className={styles.sermonTitle}>Walking in Victory</h3>
                        <p className={styles.sermonSpeaker}>Pastor Michael Todd</p>
                    </div>
                    <Link href="/sermons" className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.75rem' }}>Watch Now</Link>
                </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Events Gallery Section */}
      <section id="events" className={styles.eventsSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <motion.h2
              className={styles.sectionTitle}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Upcoming <span className={styles.highlight}>Events</span>
            </motion.h2>
            <Link href="/events" className={styles.viewAllLink}>
              View All Events →
            </Link>
          </div>

          <div className={styles.eventsGrid}>
            {[
              { id: 1, title: 'Worship Night', date: 'Nov 5', image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=2940&auto=format&fit=crop' },
              { id: 2, title: 'Youth Retreat', date: 'Nov 12-14', image: 'https://images.unsplash.com/photo-1523580846011-d3a5ce25c59a?q=80&w=2940&auto=format&fit=crop' },
              { id: 3, title: 'Community Outreach', date: 'Nov 18', image: 'https://images.unsplash.com/photo-1593113580332-ceb47bf09cb9?q=80&w=2936&auto=format&fit=crop' },
            ].map((event, index) => (
              <motion.div
                key={event.id}
                className={styles.eventCard}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className={styles.eventImageWrapper}>
                  <img src={event.image} alt={event.title} className={styles.eventImage} />
                  <div className={styles.eventOverlay}>
                    <p className={styles.eventDateBadge}>{event.date}</p>
                    <h3 className={styles.eventCardTitle}>{event.title}</h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Ministry Highlights Section */}
      <section id="ministries" className={styles.ministriesSection}>
        <div className="container">
          <div className={styles.ministriesHeader}>
            <motion.h2
              className={styles.sectionTitle}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Our <span className={styles.highlight}>Ministries</span>
            </motion.h2>
          </div>

          <div className={styles.ministriesList}>
            {[
              { id: 'sunday-school', name: 'Sunday School', desc: 'Building a strong foundation in faith for the next generation.', img: 'https://images.unsplash.com/photo-1542868727-30e46fc3f1da?q=80&w=2834&auto=format&fit=crop' },
              { id: 'sound-media', name: 'Sound and Media', desc: 'Amplifying the message through technology and creative arts.', img: 'https://images.unsplash.com/photo-1593697821252-0c9137d9fc45?q=80&w=2940&auto=format&fit=crop' },
              { id: 'choir', name: 'Choir', desc: 'Leading the congregation in powerful, spirit-filled worship.', img: 'https://images.unsplash.com/photo-1510525009512-ad7fc13eefab?q=80&w=2773&auto=format&fit=crop' }
            ].map((ministry, index) => (
              <motion.div
                key={ministry.id}
                className={styles.ministryRow}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: 0.2 }}
              >
                <div className={styles.ministryContent}>
                  <h3 className={styles.ministryName}>{ministry.name}</h3>
                  <p className={styles.ministryDesc}>{ministry.desc}</p>
                  <Link href={`/ministries/${ministry.id}`} className={styles.ministryLink}>Explore Ministry →</Link>
                </div>
                <div className={styles.ministryImageWrapper}>
                  <img src={ministry.img} alt={ministry.name} className={styles.ministryImage} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}
