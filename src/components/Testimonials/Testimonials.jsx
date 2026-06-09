import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { FiStar } from 'react-icons/fi';
import styles from './Testimonials.module.scss';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: 'LISA VANDERBUMP',
      company: 'CEO, NEXUS DIGITAL',
      quote: 'Aurelia completely transformed our online presence. Their combination of jaw-dropping motion design and solid business strategy increased our conversion rates by 40% in just two months!',
      rating: 5,
      img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80'
    },
    {
      id: 2,
      name: 'ETHAN HUNT',
      company: 'FOUNDER, APEX TECH',
      quote: 'The team at Aurelia behaves like partners rather than contractors. They were extremely receptive to our feedback, and the end product was way beyond our expectations. Pure creative genius!',
      rating: 5,
      img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80'
    },
    {
      id: 3,
      name: 'MARIA SANDOVAL',
      company: 'MARKETING head, LUMINA',
      quote: 'Working with Aurelia was a game-changer. They built a highly interactive website that was fast, beautiful, and completely responsive. Our clients keep praising the design!',
      rating: 5,
      img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80'
    }
  ];

  return (
    <section id="testimonials" className={styles.testimonialsSection}>
      <div className="container">
        
        {/* Section Header */}
        <div className={styles.header}>
          <span className={styles.subtitle}>✦ CLIENT REVIEWS</span>
          <h2 className={styles.title}>WHAT OUR CLIENTS SAY</h2>
        </div>

        {/* Swiper Slider */}
        <div className={styles.sliderWrapper}>
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={30}
            slidesPerView={1}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              bulletActiveClass: styles.activeBullet,
              bulletClass: styles.bullet
            }}
            breakpoints={{
              768: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 2,
              }
            }}
            className={styles.swiperContainer}
          >
            {testimonials.map((test) => (
              <SwiperSlide key={test.id} className={styles.swiperSlide}>
                <div className={styles.testCard}>
                  {/* Rating Stars */}
                  <div className={styles.stars}>
                    {Array(test.rating).fill().map((_, i) => (
                      <FiStar key={i} className={styles.starIcon} />
                    ))}
                  </div>

                  <p className={styles.quoteText}>"{test.quote}"</p>

                  <div className={styles.clientMeta}>
                    <img src={test.img} alt={test.name} className={styles.clientImg} />
                    <div className={styles.clientDetails}>
                      <h4 className={styles.clientName}>{test.name}</h4>
                      <p className={styles.clientCompany}>{test.company}</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

      </div>
    </section>
  );
}
