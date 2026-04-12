'use client';

import { motion } from 'framer-motion';
import styles from './page.module.css';
import Link from 'next/link';

const products = [
  {
    id: 1,
    name: 'Represent Hoodie',
    category: 'Outerwear',
    price: '$65.00',
    image: '/store/hoodie.png'
  },
  {
    id: 2,
    name: 'VTC Signature T-Shirt',
    category: 'Tops',
    price: '$35.00',
    image: '/store/tshirt.png'
  },
  {
    id: 3,
    name: 'VTC Legacy Cap',
    category: 'Accessories',
    price: '$30.00',
    image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=2072&auto=format&fit=crop' // Placeholder since generation failed
  },
  {
    id: 4,
    name: 'Transformation Journal',
    category: 'Resources',
    price: '$25.00',
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=1974&auto=format&fit=crop'
  }
];

export default function StorePage() {
  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <div className={styles.container}>
          <motion.div 
            className={styles.heroContent}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className={styles.title}>Victory <br /> Apparel</h1>
            <p className={styles.subtitle}>Represent the Kingdom in every season.</p>
          </motion.div>
        </div>
      </section>

      <section className={styles.storeSection}>
        <div className={styles.container}>
          <div className={styles.filterBar}>
            <span className={`${styles.filterItem} ${styles.filterItemActive}`}>All</span>
            <span className={styles.filterItem}>New Arrivals</span>
            <span className={styles.filterItem}>Apparel</span>
            <span className={styles.filterItem}>Accessories</span>
            <span className={styles.filterItem}>Media</span>
          </div>

          <div className={styles.grid}>
            {products.map((product, index) => (
              <motion.div 
                key={product.id}
                className={styles.productCard}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className={styles.imageWrapper}>
                  <img src={product.image} alt={product.name} className={styles.productImage} />
                </div>
                <div className={styles.productInfo}>
                  <div>
                    <p className={styles.productCategory}>{product.category}</p>
                    <h3 className={styles.productName}>{product.name}</h3>
                  </div>
                  <span className={styles.productPrice}>{product.price}</span>
                </div>
                <div style={{ padding: '0 1.5rem 1.5rem' }}>
                    <a href="#" className={styles.cta}>Add to cart</a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '8rem 2rem', textAlign: 'center', backgroundColor: '#000' }}>
         <motion.h2 
            style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', fontWeight: 900, marginBottom: '2rem' }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
         >
            NOT JUST A BRAND. <br /> <span style={{ color: 'var(--tc-orange)' }}>IT&apos;S A LIFESTYLE.</span>
         </motion.h2>
         <Link href="https://therepresentstore.com/" target="_blank" className="btn btn-secondary">
            Visit Official Represent Store
         </Link>
      </section>
    </main>
  );
}
