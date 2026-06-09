import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import styles from './Services.module.scss';
import brandImg from '../../assets/project_brand.png';
import webImg from '../../assets/project_web.png';

export default function Services() {
  const services = [
    {
      id: 'brand',
      tag: 'STRATEGY',
      title: 'BRAND BUILDING & STRATEGY.',
      desc: 'Lorem ipsum do adipiscing elit ut elit tellus luctus nec ullamcorper mattis pulvinar dapibus leo.',
      img: brandImg,
      featured: false
    },
    {
      id: 'digital',
      tag: 'DEVELOPMENT',
      title: 'CREATIVE DIGITAL SOLUTION.',
      desc: 'Lorem ipsum do adipiscing elit ut elit tellus luctus nec ullamcorper mattis pulvinar dapibus leo.',
      img: webImg,
      featured: true
    },
    {
      id: 'marketing',
      tag: 'MARKETING',
      title: 'MARKETING & CAMPAIGN.',
      desc: 'Lorem ipsum do adipiscing elit ut elit tellus luctus nec ullamcorper mattis pulvinar dapibus leo.',
      // We can use a high quality Unsplash image for marketing campaign
      img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80',
      featured: false
    }
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.2,
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1]
      }
    })
  };

  return (
    <section id="services" className={styles.servicesSection}>
      <div className="container">
        
        {/* Header Section */}
        <div className={styles.header}>
          <div className={styles.titleWrapper}>
            <div className={styles.tagline}>
              <svg className={styles.tagStar} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z" fill="#D9FF00" />
              </svg>
              <span>WHAT WE DO</span>
            </div>
            <h2 className={styles.title}>
              DESIGNING FOR SEAMLESS AND<br />ENJOYABLE INTERACTIONS.
            </h2>
          </div>
          <a href="#portfolio" className={styles.allServicesBtn}>
            <span>ALL SERVICES</span>
            <div className={styles.btnArrow}>
              <FiArrowUpRight />
            </div>
          </a>
        </div>

        {/* Grid Cards */}
        <div className={styles.gridContainer}>
          {services.map((service, idx) => (
            <motion.div
              key={service.id}
              className={`${styles.card} ${service.featured ? styles.featuredCard : ''}`}
              custom={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={cardVariants}
              whileHover={{ y: -10 }}
            >
              <div className={styles.cardHeader}>
                <h3 className={styles.cardTitle}>{service.title}</h3>
                <div className={styles.arrowIcon}>
                  <FiArrowUpRight />
                </div>
              </div>
              <p className={styles.cardDesc}>{service.desc}</p>
              
              <div className={styles.imageWrapper}>
                <img src={service.img} alt={service.title} className={styles.cardImg} />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
