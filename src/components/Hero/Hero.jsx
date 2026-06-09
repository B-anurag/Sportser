import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { FiArrowRight } from 'react-icons/fi';
import styles from './Hero.module.scss';
import heroImg from '../../assets/hero_creative.png';

export default function Hero() {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const imageRef = useRef(null);
  const floatingRef1 = useRef(null);
  const floatingRef2 = useRef(null);

  useEffect(() => {
    // GSAP Parallax Effect on Scroll
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const xPos = (clientX / window.innerWidth - 0.5) * 30;
      const yPos = (clientY / window.innerHeight - 0.5) * 30;

      gsap.to(imageRef.current, {
        x: xPos * 0.5,
        y: yPos * 0.5,
        duration: 1,
        ease: 'power2.out',
      });

      gsap.to(floatingRef1.current, {
        x: -xPos * 1.5,
        y: -yPos * 1.5,
        duration: 1,
        ease: 'power2.out',
      });

      gsap.to(floatingRef2.current, {
        x: xPos * 1.2,
        y: yPos * 1.2,
        duration: 1,
        ease: 'power2.out',
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const stats = [
    { value: '500+', label: 'Happy Clients' },
    { value: '125+', label: 'Projects Completed' },
    { value: '450+', label: 'Media Features' },
  ];

  return (
    <section ref={heroRef} id="home" className={styles.heroSection}>
      {/* Background Grid Lines */}
      <div className={styles.bgLines}>
        <div className={styles.line}></div>
        <div className={styles.line}></div>
        <div className={styles.line}></div>
      </div>

      <div className={`${styles.heroContainer} container`}>
        {/* Left Side: Stats & Team info */}
        <motion.div 
          className={styles.leftSidebar}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className={styles.teamAvatars}>
            <div className={styles.avatarGroup}>
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" alt="Team 1" />
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80" alt="Team 2" />
              <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80" alt="Team 3" />
            </div>
            <p className={styles.teamText}>
              THE EXPERT TEAM BRINGS A CREATIVITY TO EVERY PROJECT.
            </p>
          </div>

          <div className={styles.statsContainer}>
            {stats.map((stat, idx) => (
              <div key={idx} className={styles.statItem}>
                <h3 className={styles.statValue}>{stat.value}</h3>
                <p className={styles.statLabel}>{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Center: Overlapping Typography and Image */}
        <div className={styles.centerHeadingContainer}>
          <div className={styles.headingWrapper}>
            <motion.h1 
              ref={titleRef}
              className={styles.hugeTitle}
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, cubicBezier: [0.16, 1, 0.3, 1] }}
            >
              <span className={styles.filledText}>CREATIVE</span>
              <br />
              <span className={styles.strokeText}>AGENCY</span>
            </motion.h1>

            {/* Overlapping Hero Image */}
            <motion.div 
              ref={imageRef}
              className={styles.heroImageWrapper}
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.4, ease: 'easeOut' }}
            >
              <img src={heroImg} className={styles.heroImg} alt="Creative Professional" />
              <div className={styles.imageBackdropCircle}></div>
            </motion.div>
          </div>
        </div>

        {/* Right Side: Description & CTA */}
        <motion.div 
          className={styles.rightSidebar}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className={styles.descBox}>
            <p className={styles.heroDesc}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut tellus luctus, nec ullamcorper mattis, pulvinar dapibus leo.
            </p>
            <a href="#contact" className={styles.getStartedBtn}>
              <span>GET STARTED</span>
              <div className={styles.arrowCircle}>
                <FiArrowRight />
              </div>
            </a>
          </div>
        </motion.div>

        {/* Floating Decorative Elements */}
        <div ref={floatingRef1} className={`${styles.floatingObj} ${styles.starObj}`}>
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z" stroke="#D9FF00" strokeWidth="2" fill="none" />
          </svg>
        </div>
        <div ref={floatingRef2} className={`${styles.floatingObj} ${styles.circleObj}`}></div>
        <div className={`${styles.floatingObj} ${styles.outlineStar}`}>
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z" stroke="rgba(255,255,255,0.2)" strokeWidth="1" fill="none" />
          </svg>
        </div>
      </div>
    </section>
  );
}
