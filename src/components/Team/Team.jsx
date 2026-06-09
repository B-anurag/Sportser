import { motion } from 'framer-motion';
import { FiTwitter, FiLinkedin, FiDribbble, FiInstagram } from 'react-icons/fi';
import styles from './Team.module.scss';

export default function Team() {
  const members = [
    {
      id: 1,
      name: 'SARAH JENKINS',
      role: 'CREATIVE DIRECTOR',
      img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 2,
      name: 'ALEX RIVERA',
      role: 'LEAD UI/UX DESIGNER',
      img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 3,
      name: 'ELENA ROSTOVA',
      role: 'SENIOR STRATEGIST',
      img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 4,
      name: 'MARCUS CHEN',
      role: 'LEAD DEVELOPER',
      img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80',
    }
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (idx) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: idx * 0.15,
        duration: 0.7,
        ease: 'easeOut'
      }
    })
  };

  return (
    <section id="team" className={styles.teamSection}>
      <div className="container">
        
        {/* Section Header */}
        <div className={styles.header}>
          <div className={styles.titleWrapper}>
            <span className={styles.subtitle}>✦ MEET OUR CREATIVES</span>
            <h2 className={styles.title}>TEAM OF EXPERTS</h2>
          </div>
          
          <div className={styles.statsColumn}>
            <div className={styles.statMini}>
              <h3>300+</h3>
              <p>DESIGN AWARDS</p>
            </div>
            <div className={styles.statMini}>
              <h3>200+</h3>
              <p>GLOBAL PROJECTS</p>
            </div>
          </div>
        </div>

        {/* Team Grid */}
        <div className={styles.grid}>
          {members.map((member, idx) => (
            <motion.div
              key={member.id}
              className={styles.memberCard}
              custom={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={cardVariants}
            >
              <div className={styles.imageWrapper}>
                <img src={member.img} alt={member.name} className={styles.memberImg} />
                
                {/* Social Hover Panel */}
                <div className={styles.socialOverlay}>
                  <div className={styles.socialIcons}>
                    <a href="#" className={styles.socialIcon} aria-label="Twitter"><FiTwitter /></a>
                    <a href="#" className={styles.socialIcon} aria-label="LinkedIn"><FiLinkedin /></a>
                    <a href="#" className={styles.socialIcon} aria-label="Dribbble"><FiDribbble /></a>
                    <a href="#" className={styles.socialIcon} aria-label="Instagram"><FiInstagram /></a>
                  </div>
                </div>
              </div>
              
              <div className={styles.memberInfo}>
                <h3 className={styles.memberName}>{member.name}</h3>
                <p className={styles.memberRole}>{member.role}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
