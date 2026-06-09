import { motion } from 'framer-motion';
import { FiCheckCircle, FiStar, FiAward, FiArrowUpRight } from 'react-icons/fi';
import styles from './About.module.scss';
import aboutImg from '../../assets/about_woman.png';

export default function About() {
  const skills = [
    { name: 'SUCCESSFUL CAMPAIGN LAUNCHES', level: 90 },
    { name: 'FUTURISTIC DESIGN', level: 85 },
    { name: 'MODERN BRAND PROJECTS', level: 95 }
  ];

  return (
    <section id="about" className={styles.aboutSection}>
      <div className="container">
        <div className={styles.gridContainer}>
          
          {/* Column 1: Info & Details */}
          <motion.div 
            className={styles.infoCol}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className={styles.tagline}>
              <span className={styles.dot}></span>
              <span>WHO WE ARE</span>
            </div>
            
            <h2 className={styles.title}>
              CREATIVITY<br />MEETS STRATEGY.
            </h2>
            
            <p className={styles.desc}>
              With a team of passionate designers, marketers, and innovators, we specialize in delivering unique solutions that elevate your brand and captivate your audience.
            </p>

            <div className={styles.featuresList}>
              <div className={styles.featureItem}>
                <div className={`${styles.iconCircle} ${styles.limeIcon}`}>
                  <FiStar />
                </div>
                <div className={styles.featureText}>
                  <h4>OVER 10 YEARS OF EXPERIENCE</h4>
                </div>
              </div>

              <div className={styles.featureItem}>
                <div className={`${styles.iconCircle} ${styles.blueIcon}`}>
                  <FiAward />
                </div>
                <div className={styles.featureText}>
                  <h4>TRUSTED BY GLOBAL BRANDS</h4>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Column 2: Woman Image */}
          <motion.div 
            className={styles.imageCol}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className={styles.imageWrapper}>
              <img src={aboutImg} alt="Creative Strategist" className={styles.aboutImg} />
              <div className={styles.outlineRing}></div>
            </div>
          </motion.div>

          {/* Column 3: Progress Bars & CTA */}
          <motion.div 
            className={styles.progressCol}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className={styles.skillsWrapper}>
              {skills.map((skill, idx) => (
                <div key={idx} className={styles.skillItem}>
                  <div className={styles.skillInfo}>
                    <span className={styles.skillName}>{skill.name}</span>
                    <span className={styles.skillPercent}>{skill.level}%</span>
                  </div>
                  <div className={styles.progressBg}>
                    <motion.div 
                      className={styles.progressBar}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, delay: 0.5, ease: 'easeOut' }}
                    ></motion.div>
                  </div>
                </div>
              ))}
            </div>

            <p className={styles.secondaryText}>
              Consesctetur adipiscing congue optent placerat senec efficitur aptent malesuada platea tincidunt iaculis.
            </p>

            <a href="#services" className={styles.aboutCta}>
              <span>ABOUT US</span>
              <FiArrowUpRight />
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
