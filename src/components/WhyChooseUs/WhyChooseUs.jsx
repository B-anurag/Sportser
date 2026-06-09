import { motion } from 'framer-motion';
import { FiCpu, FiCompass, FiZap } from 'react-icons/fi';
import styles from './WhyChooseUs.module.scss';

export default function WhyChooseUs() {
  const features = [
    {
      icon: <FiCpu />,
      title: 'INNOVATION',
      desc: 'We push the boundaries of design and technology, crafting futuristic interfaces and experiences that set industry standards.',
      color: '#D9FF00' // Lime Green
    },
    {
      icon: <FiCompass />,
      title: 'STRATEGY',
      desc: 'Every pixel and campaign is backed by research and data. We align creative genius with real-world business objectives.',
      color: '#001BFF' // Electric Blue
    },
    {
      icon: <FiZap />,
      title: 'EXECUTION',
      desc: 'Seamless delivery with meticulous attention to detail. We bring complex animations and web structures to life flawlessly.',
      color: '#FFFFFF' // White
    }
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (idx) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: idx * 0.2,
        duration: 0.6,
        ease: 'easeOut'
      }
    })
  };

  return (
    <section id="whychooseus" className={styles.whySection}>
      <div className="container">
        
        {/* Section Header */}
        <div className={styles.header}>
          <p className={styles.tagline}>✦ WHY CHOOSE US</p>
          <h2 className={styles.title}>
            TRANSFORMING IDEAS INTO MEMORABLE BRAND EXPERIENCES.
          </h2>
        </div>

        {/* Feature Grid */}
        <div className={styles.grid}>
          {features.map((feature, idx) => (
            <motion.div 
              key={idx} 
              className={styles.card}
              custom={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={cardVariants}
              whileHover={{ y: -8 }}
            >
              <div 
                className={styles.iconBox} 
                style={{ '--accent-color': feature.color }}
              >
                {feature.icon}
              </div>
              <h3 className={styles.cardTitle}>{feature.title}</h3>
              <p className={styles.cardDesc}>{feature.desc}</p>
              
              <div className={styles.cardBorderGlow}></div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
