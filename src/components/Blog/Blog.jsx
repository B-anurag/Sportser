import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import styles from './Blog.module.scss';

export default function Blog() {
  const articles = [
    {
      id: 1,
      category: 'DESIGN SYSTEMS',
      date: 'MAY 15, 2026',
      title: 'HOW TO BUILD A SCALABLE DESIGN SYSTEM FOR WEBFLOW',
      img: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=500&q=80',
      link: '#'
    },
    {
      id: 2,
      category: 'MARKETING',
      date: 'MAY 10, 2026',
      title: 'THE RETHINK: HOW ARTIFICIAL INTELLIGENCE SHAPES BRANDING',
      img: 'https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&w=500&q=80',
      link: '#'
    },
    {
      id: 3,
      category: 'DEVELOPMENT',
      date: 'APR 28, 2026',
      title: 'MAXIMIZING RENDER SPEED AND PERFORMANCE IN REACT 19',
      img: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=500&q=80',
      link: '#'
    }
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (idx) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: idx * 0.15,
        duration: 0.6,
        ease: 'easeOut'
      }
    })
  };

  return (
    <section id="blog" className={styles.blogSection}>
      <div className="container">
        
        {/* Section Header */}
        <div className={styles.header}>
          <span className={styles.subtitle}>✦ LATEST ARTICLES</span>
          <h2 className={styles.title}>STAY INSPIRED WITH OUR LATEST INSIGHTS</h2>
        </div>

        {/* Blog Cards Grid */}
        <div className={styles.grid}>
          {articles.map((article, idx) => (
            <motion.article 
              key={article.id} 
              className={styles.blogCard}
              custom={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={cardVariants}
            >
              <div className={styles.imageWrapper}>
                <img src={article.img} alt={article.title} className={styles.blogImg} />
                <div className={styles.categoryBadge}>{article.category}</div>
              </div>
              
              <div className={styles.cardContent}>
                <span className={styles.date}>{article.date}</span>
                <h3 className={styles.cardTitle}>{article.title}</h3>
                
                <a href={article.link} className={styles.readMoreBtn}>
                  <span>READ MORE</span>
                  <div className={styles.arrowIcon}>
                    <FiArrowRight />
                  </div>
                </a>
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}
