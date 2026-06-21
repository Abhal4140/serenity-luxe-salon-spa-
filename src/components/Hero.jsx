import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { FiChevronDown, FiCalendar } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'

export default function Hero() {
  const ref = useRef(null)
  const navigate = useNavigate()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const textOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  return (
    <section
      ref={ref}
      className="hero-root"
      style={{
        position: 'relative',
        height: '100vh',
        minHeight: '600px',
        maxHeight: '900px',
        overflow: 'hidden',
      }}
    >

      {/* Parallax image (converted to <img> so we can control mobile aspect ratio + object-position) */}
      <motion.div style={{ position: 'absolute', inset: 0, y: bgY }}>
        {/* Desktop/Tablet hero */}
        <img
          src="/Spa_3.png"
          alt="Serenity Luxe Salon & Spa hero"
          loading="eager"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center 20%',
            // Tablet crop tweak
            transition: 'opacity 0.25s ease',
          }}
          className="hero-img-desktop"
        />

        {/* Mobile portrait hero: prevents over-zooming by using a portrait crop + controlled height */}
        <div
          className="hero-img-mobile"
          style={{
            position: 'absolute',
            inset: 0,
            opacity: 0,
            transition: 'opacity 0.25s ease',
            willChange: 'opacity',
          }}
        >
          <img
            src="/gallery_couple_spa.png"
            alt="Serenity Luxe couple spa suite"
            loading="eager"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
              display: 'block',
            }}
          />
        </div>


        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(254,250,244,0.04) 0%, transparent 40%, rgba(254,250,244,0.35) 100%)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(254,250,244,0.08), transparent, rgba(254,250,244,0.08))' }} />
      </motion.div>


      {/* Responsive hero behavior */}
      <style>{`
        /* Tablet: slightly different focal crop */
        @media (min-width: 768px) and (max-width: 1023px) {
          .hero-img-desktop { object-position: center 30% !important; }
        }

        /* Mobile: switch to portrait image + adjust hero height to avoid zooming */
        @media (max-width: 767px) {
          /* Swap images */
          .hero-img-desktop { opacity: 0; }
          .hero-img-mobile { opacity: 1 !important; }

          /* Ensure focal point remains visible */
          .hero-img-mobile img { object-position: center !important; }

          /* Mobile: portrait hero crop + height control (prevents over-zoom) */
          .hero-root {
            height: 66vh !important;
            min-height: 420px !important;
            max-height: none !important;
          }

          /* Force the portrait crop aspect and keep it premium */
          .hero-img-mobile { aspect-ratio: 4 / 5; }
        }
      `}</style>


      {/* Scroll indicator */}

      <motion.div
        style={{ opacity: textOpacity, position: 'absolute', bottom: '2.5rem', left: 0, right: 0, marginLeft: 'auto', marginRight: 'auto', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', cursor: 'pointer' }}

        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.7 }}
        onClick={() => window.scrollBy({ top: window.innerHeight * 0.8, behavior: 'smooth' })}
      >
        <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.18em', color: '#C9A96E' }}>Discover</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}>
          <FiChevronDown size={22} color="#C9A96E" />
        </motion.div>
      </motion.div>
    </section>
  )
}
