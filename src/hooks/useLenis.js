import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function useLenis() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // standard smooth-scroll easing
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });

    // Tell ScrollTrigger to listen to Lenis events
    lenis.on('scroll', () => {
      ScrollTrigger.update();
    });

    // Connect GSAP ticker to Lenis requestAnimationFrame (raf)
    const rafUpdate = (time) => {
      lenis.raf(time * 1000);
    };
    
    gsap.ticker.add(rafUpdate);
    gsap.ticker.lagSmoothing(0);

    // Make lenis globally accessible for other animations if needed
    window.lenis = lenis;

    return () => {
      gsap.ticker.remove(rafUpdate);
      lenis.destroy();
      window.lenis = null;
    };
  }, []);
}
