import { useState, useEffect } from 'react';
import { FiPhoneCall, FiMenu, FiX, FiArrowUpRight } from 'react-icons/fi';
import styles from './Navbar.module.scss';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Pages', href: '#whychooseus' }, // Or another section
    { label: 'Contact Us', href: '#contact' }
  ];

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.navContainer}>
        {/* Left: Logo */}
        <a href="#home" className={styles.logo}>
          <svg className={styles.logoStar} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z" fill="#D9FF00" />
          </svg>
          <div className={styles.logoText}>
            AURELIA
            <span>CREATIVE</span>
          </div>
        </a>

        {/* Center: Navigation Links */}
        <div className={styles.navMenu}>
          {navLinks.map((link, idx) => (
            <a key={idx} href={link.href} className={styles.navLink}>
              {link.label}
              <span className={styles.underline}></span>
            </a>
          ))}
        </div>

        {/* Right: Phone & CTA Button */}
        <div className={styles.navActions}>
          <a href="tel:+4387956739876" className={styles.phoneBtn}>
            <span className={styles.phoneIcon}>
              <FiPhoneCall />
            </span>
            <span className={styles.phoneNumber}>+43 879 5673 9876</span>
          </a>
          <a href="#contact" className={styles.ctaBtn}>
            Get Started
            <FiArrowUpRight className={styles.ctaArrow} />
          </a>
          
          {/* Hamburger Menu Toggle */}
          <button className={styles.hamburger} onClick={toggleMobileMenu} aria-label="Toggle menu">
            {mobileMenuOpen ? <FiX size={26} /> : <FiMenu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`${styles.mobileDrawer} ${mobileMenuOpen ? styles.mobileOpen : ''}`}>
        <div className={styles.mobileDrawerContent}>
          {navLinks.map((link, idx) => (
            <a 
              key={idx} 
              href={link.href} 
              className={styles.mobileNavLink}
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className={styles.mobileDrawerActions}>
            <a href="tel:+4387956739876" className={styles.mobilePhoneBtn}>
              <FiPhoneCall />
              <span>+43 879 5673 9876</span>
            </a>
            <a href="#contact" className={styles.mobileCtaBtn} onClick={() => setMobileMenuOpen(false)}>
              Get Started
              <FiArrowUpRight />
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
