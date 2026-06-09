import useLenis from '../hooks/useLenis';
import Navbar from '../components/Navbar/Navbar';
import Hero from '../components/Hero/Hero';
import Marquee from '../components/Marquee/Marquee';
import Services from '../components/Services/Services';
import About from '../components/About/About';
import Partners from '../components/Partners/Partners';
import WhyChooseUs from '../components/WhyChooseUs/WhyChooseUs';
import Portfolio from '../components/Portfolio/Portfolio';
import Team from '../components/Team/Team';
import Testimonials from '../components/Testimonials/Testimonials';
import Blog from '../components/Blog/Blog';
import CTA from '../components/CTA/CTA';
import Footer from '../components/Footer/Footer';

export default function Home() {
  // Initialize Lenis smooth scroll
  useLenis();

  return (
    <>
      <Navbar />
      <Hero />
      <Marquee />
      <Services />
      <About />
      <Partners />
      <WhyChooseUs />
      <Portfolio />
      <Team />
      <Testimonials />
      <Blog />
      <CTA />
      <Footer />
    </>
  );
}
