import { FiFacebook, FiTwitter, FiInstagram, FiLinkedin, FiArrowUp } from 'react-icons/fi';
import styles from './Footer.module.scss';

export default function Footer() {
  const scrollToTop = () => {
    if (window.lenis) {
      window.lenis.scrollTo('#home');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className={styles.footer}>
      <div className="container">
        
        {/* Main Columns Grid */}
        <div className={styles.grid}>
          
          {/* Column 1: Logo and Info */}
          <div className={`${styles.col} ${styles.infoCol}`}>
            <a href="#home" className={styles.logo}>
              <svg className={styles.logoStar} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z" fill="#D9FF00" />
              </svg>
              <div className={styles.logoText}>
                AURELIA
                <span>CREATIVE</span>
              </div>
            </a>
            <p className={styles.description}>
              We are a team of creators, developers, and strategists dedicated to crafting futuristic and high-end digital experiences.
            </p>
            <div className={styles.socials}>
              <a href="#" aria-label="Facebook"><FiFacebook /></a>
              <a href="#" aria-label="Twitter"><FiTwitter /></a>
              <a href="#" aria-label="Instagram"><FiInstagram /></a>
              <a href="#" aria-label="LinkedIn"><FiLinkedin /></a>
            </div>
          </div>

          {/* Column 2: Services */}
          <div className={styles.col}>
            <h3 className={styles.colTitle}>SERVICES</h3>
            <ul className={styles.links}>
              <li><a href="#services">Brand Building</a></li>
              <li><a href="#services">Creative Digital Solutions</a></li>
              <li><a href="#services">Marketing Campaigns</a></li>
              <li><a href="#services">UI/UX Design</a></li>
              <li><a href="#services">E-Commerce Development</a></li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div className={styles.col}>
            <h3 className={styles.colTitle}>COMPANY</h3>
            <ul className={styles.links}>
              <li><a href="#about">About Us</a></li>
              <li><a href="#portfolio">Our Portfolio</a></li>
              <li><a href="#team">Our Team</a></li>
              <li><a href="#blog">Latest News</a></li>
              <li><a href="#contact">Contact Us</a></li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className={styles.col}>
            <h3 className={styles.colTitle}>CONTACT</h3>
            <ul className={styles.contactDetails}>
              <li>
                <span>Email:</span>
                <a href="mailto:hello@aurelia.agency">hello@aurelia.agency</a>
              </li>
              <li>
                <span>Phone:</span>
                <a href="tel:+4387956739876">+43 879 5673 9876</a>
              </li>
              <li>
                <span>Address:</span>
                <p>101 Futuristic Ave, Creative City, 9401</p>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            © 2026 Aurelia Creative Agency. All Rights Reserved.
          </p>
          <button className={styles.backToTop} onClick={scrollToTop} aria-label="Back to top">
            <span>Back to top</span>
            <FiArrowUp />
          </button>
        </div>

      </div>
    </footer>
  );
}
