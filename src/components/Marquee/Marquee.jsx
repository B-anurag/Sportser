import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import styles from './Marquee.module.scss';

export default function Marquee() {
  const marqueeRef = useRef(null);

  useEffect(() => {
    const marqueeElement = marqueeRef.current;
    
    // Animate the marquee text track infinitely
    const width = marqueeElement.scrollWidth / 2; // We double the text to make it continuous
    
    const animation = gsap.to(marqueeElement, {
      x: -width,
      ease: 'none',
      duration: 18, // Adjust duration for speed control
      repeat: -1,
    });

    return () => {
      animation.kill();
    };
  }, []);

  const marqueeText = "BRANDING ✦ GRAPHIC DESIGN ✦ WEB DESIGN ✦ DIGITAL MARKETING ✦ UI/UX DESIGN ✦ ";
  
  // Repeat the text 4 times to ensure it overflows the screen easily
  const repeatedText = Array(4).fill(marqueeText).join("");

  return (
    <div className={styles.marqueeWrapper}>
      <div ref={marqueeRef} className={styles.marqueeTrack}>
        <span className={styles.marqueeText}>{repeatedText}</span>
        <span className={styles.marqueeText}>{repeatedText}</span>
      </div>
    </div>
  );
}
