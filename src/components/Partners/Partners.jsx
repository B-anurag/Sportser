import { motion } from 'framer-motion';
import { 
  SiSlack, SiSpotify, SiFigma, SiAirbnb, 
  SiStripe, SiNetflix, SiGoogle, SiShopify 
} from 'react-icons/si';
import styles from './Partners.module.scss';

export default function Partners() {
  const partners = [
    { name: 'Slack', icon: <SiSlack /> },
    { name: 'Spotify', icon: <SiSpotify /> },
    { name: 'Figma', icon: <SiFigma /> },
    { name: 'Airbnb', icon: <SiAirbnb /> },
    { name: 'Stripe', icon: <SiStripe /> },
    { name: 'Netflix', icon: <SiNetflix /> },
    { name: 'Google', icon: <SiGoogle /> },
    { name: 'Shopify', icon: <SiShopify /> }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section className={styles.partnersSection}>
      <div className="container">
        <div className={styles.containerBox}>
          <p className={styles.sectionSubtitle}>COLLABORATING WITH THE BEST</p>
          <motion.div 
            className={styles.grid}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {partners.map((partner, idx) => (
              <motion.div 
                key={idx} 
                className={styles.partnerCard}
                variants={itemVariants}
                whileHover={{ scale: 1.1, color: '#D9FF00' }}
              >
                <div className={styles.iconWrapper}>
                  {partner.icon}
                </div>
                <span className={styles.partnerName}>{partner.name}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
