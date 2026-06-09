import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import styles from './Portfolio.module.scss';
import brandImg from '../../assets/project_brand.png';
import webImg from '../../assets/project_web.png';

export default function Portfolio() {
  const [filter, setFilter] = useState('all');

  const categories = [
    { id: 'all', label: 'All Work' },
    { id: 'branding', label: 'Branding' },
    { id: 'web', label: 'Web Design' },
    { id: 'marketing', label: 'Marketing' }
  ];

  const projects = [
    {
      id: 1,
      title: 'AURA COSMETICS BRANDING',
      category: 'branding',
      img: brandImg,
      size: 'large' // for masonry effect
    },
    {
      id: 2,
      title: 'CYBERPUNK DASHBOARD',
      category: 'web',
      img: webImg,
      size: 'medium'
    },
    {
      id: 3,
      title: 'FINTECH MOBILE APPLICATION',
      category: 'web',
      img: 'https://images.unsplash.com/photo-1616469829581-73993eb86b02?auto=format&fit=crop&w=600&q=80',
      size: 'medium'
    },
    {
      id: 4,
      title: 'NEON EDGE ADVERTISING',
      category: 'marketing',
      img: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=600&q=80',
      size: 'large'
    },
    {
      id: 5,
      title: 'E-COMMERCE FASHION HUB',
      category: 'web',
      img: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=600&q=80',
      size: 'medium'
    },
    {
      id: 6,
      title: 'LUMINA IDENTITY GUIDES',
      category: 'branding',
      img: 'https://images.unsplash.com/photo-1509343256512-d77a5cb3791b?auto=format&fit=crop&w=600&q=80',
      size: 'medium'
    }
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="portfolio" className={styles.portfolioSection}>
      <div className="container">
        
        {/* Section Header with Filters */}
        <div className={styles.header}>
          <div className={styles.titleWrapper}>
            <span className={styles.subtitle}>✦ FEATURED WORKS</span>
            <h2 className={styles.title}>OUR WORK SPEAKS FOR ITSELF</h2>
          </div>
          
          <div className={styles.filterList}>
            {categories.map(cat => (
              <button
                key={cat.id}
                className={`${styles.filterBtn} ${filter === cat.id ? styles.activeFilter : ''}`}
                onClick={() => setFilter(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry Grid */}
        <motion.div layout className={styles.grid}>
          <AnimatePresence mode="popLayout">
            {filteredProjects.map(project => (
              <motion.div
                layout
                key={project.id}
                className={`${styles.projectCard} ${styles[project.size]}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                whileHover="hover"
              >
                <div className={styles.imageWrapper}>
                  <img src={project.img} alt={project.title} className={styles.projectImg} />
                  
                  {/* Overlay Content */}
                  <div className={styles.overlay}>
                    <div className={styles.overlayContent}>
                      <span className={styles.projectCat}>{project.category.toUpperCase()}</span>
                      <h3 className={styles.projectTitle}>{project.title}</h3>
                    </div>
                    <div className={styles.arrowCircle}>
                      <FiArrowUpRight />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
