import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import styles from './CTA.module.scss';

export default function CTA() {
  return (
    <section id="contact" className={styles.ctaSection}>
      <div className={styles.backdropGlow}></div>
      
      <div className={`${styles.ctaContainer} container`}>
        <motion.div 
          className={styles.contentBox}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <span className={styles.tag}>✦ START A PROJECT</span>
          
          <h2 className={styles.title}>
            LET'S CREATE SOMETHING EXTRAORDINARY TOGETHER.
          </h2>
          
          <p className={styles.description}>
            Have an idea? Let's discuss your next project and turn it into a digital masterpiece that outshines the competition.
          </p>

          <a href="mailto:hello@aurelia.agency" className={styles.projectBtn}>
            <span>START YOUR PROJECT</span>
            <div className={styles.arrowIcon}>
              <FiArrowRight />
            </div>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
