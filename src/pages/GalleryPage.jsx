import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiX, FiZoomIn } from 'react-icons/fi'
import SEOMeta from '../components/SEOMeta'
import PageTransition from '../components/PageTransition'
import PageHero from '../components/PageHero'

const galleryItems = [
  // Salon Interior
  { src: '/gallery_relaxation.png', alt: 'Relaxation lounge inside Serenity Luxe', label: 'Salon Interior', category: 'Salon Interior', span: 'normal' },

  // Spa Rooms
  { src: '/gallery_spa_room.png', alt: 'Luxury spa treatment room at Serenity Luxe', label: 'Spa Treatment Room', category: 'Spa Rooms', span: 'tall' },

  // Hair Services
  { src: '/gallery_hair_salon.png', alt: 'Premium hair salon station at Serenity Luxe', label: 'Hair Styling Studio', category: 'Hair Services', span: 'normal' },

  // Beauty Services
  { src: '/gallery_facial.png', alt: 'Luxury facial treatment at Serenity Luxe Spa', label: 'Facial Treatments', category: 'Beauty Services', span: 'tall' },
  { src: '/gallery_manicure.png', alt: 'Elegant manicure station at Serenity Luxe', label: 'Nail & Beauty Bar', category: 'Beauty Services', span: 'normal' },

  // Ambience
  { src: '/gallery_relaxation.png', alt: 'Serenity Luxe relaxation ambience at Pimple Nilakh Pune', label: 'Ambience', category: 'Ambience', span: 'wide' },

  // Couple Spa
  { src: '/gallery_couple_spa.png', alt: 'Romantic couple spa suite at Serenity Luxe', label: 'Couple Spa Suite', category: 'Couple Spa', span: 'normal' },
]


const galleryCategories = ['Salon Interior', 'Spa Rooms', 'Hair Services', 'Beauty Services', 'Ambience', 'Couple Spa']

export default function GalleryPage() {
  const [lightbox, setLightbox] = useState(null)
  const [activeCategory, setActiveCategory] = useState('All')


  return (
    <PageTransition>
      <SEOMeta
        title="Gallery – Serenity Luxe Salon & Spa | Our Spaces & Treatments"
        description="A visual journey inside Serenity Luxe Salon and Spa — our luxury treatment rooms, couple suites, hair salon and relaxation spaces in Pimple Nilakh, Pune."
        keywords="serenity luxe spa photos, salon interior pune, luxury spa images pimple nilakh"
      />

      <PageHero
        tag="Visual Journey"
        title="A Glimpse Inside"
        subtitle="Step inside Serenity Luxe and experience the beauty of our thoughtfully designed spaces, treatments and serene ambience."
      />

      {/* Masonry Gallery */}
      <section style={{ background: '#FEFAF4', padding: '4rem 0 5rem' }}>
        <div className="container-luxe">
          {/* Category filter */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center', marginBottom: '2.5rem' }}>
            <button
              onClick={() => setActiveCategory('All')}
              style={{
                padding: '0.6rem 1.2rem',
                borderRadius: '9999px',
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.875rem',
                fontWeight: 500,
                cursor: 'pointer',
                border: activeCategory === 'All' ? 'none' : '1.5px solid rgba(232,220,207,0.9)',
                background: activeCategory === 'All' ? '#C9A96E' : 'white',
                color: activeCategory === 'All' ? '#FEFAF4' : '#9C8B7A',
                boxShadow: activeCategory === 'All' ? '0 4px 20px rgba(201,169,110,0.25)' : 'none',
                transition: 'all 0.25s ease',
              }}
            >
              All
            </button>
            {galleryCategories.map((c) => (
              <button
                key={c}
                onClick={() => setActiveCategory(c)}
                style={{
                  padding: '0.6rem 1.2rem',
                  borderRadius: '9999px',
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  cursor: 'pointer',
                  border: activeCategory === c ? 'none' : '1.5px solid rgba(232,220,207,0.9)',
                  background: activeCategory === c ? '#C9A96E' : 'white',
                  color: activeCategory === c ? '#FEFAF4' : '#9C8B7A',
                  boxShadow: activeCategory === c ? '0 4px 20px rgba(201,169,110,0.25)' : 'none',
                  transition: 'all 0.25s ease',
                }}
              >
                {c}
              </button>
            ))}
          </div>
          <motion.div

            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.6, delay: 0.1 }}
            className="masonry-grid"
          >
            {(activeCategory === 'All' ? galleryItems : galleryItems.filter(it => it.category === activeCategory)).map((item, i) => (

              <motion.div
                key={i}
                className="masonry-item"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.09, duration: 0.5 }}
                onClick={() => setLightbox(item)}
                style={{ borderRadius: '1.25rem', overflow: 'hidden', cursor: 'pointer', position: 'relative' }}
                whileHover={{ scale: 1.015 }}
              >
                <img
                  src={item.src} alt={item.alt}
                  loading="lazy"
                  style={{
                    width: '100%', objectFit: 'cover', display: 'block',
                    height: item.span === 'tall' ? '420px' : '280px',
                    transition: 'transform 0.7s ease',
                  }}
                  onMouseEnter={e => e.target.style.transform = 'scale(1.06)'}
                  onMouseLeave={e => e.target.style.transform = 'scale(1)'}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(61,53,48,0.55) 0%, transparent 55%)', opacity: 0, transition: 'opacity 0.35s' }}
                  onMouseEnter={e => e.target.style.opacity = 1}
                  onMouseLeave={e => e.target.style.opacity = 0}
                />
                <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0, transition: 'opacity 0.3s', pointerEvents: 'none' }}>
                  <div style={{ width: '3rem', height: '3rem', borderRadius: '50%', background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(255,255,255,0.4)' }}>
                    <FiZoomIn size={20} color="white" />
                  </div>
                </div>
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1rem', opacity: 0, transition: 'opacity 0.3s', pointerEvents: 'none' }}>
                  <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '0.95rem', color: '#FEFAF4', fontWeight: 500 }}>{item.category}</span>

                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Gallery overlay hover fix */}
          <style>{`
            .masonry-item:hover > div:nth-child(2) { opacity: 1 !important; }
            .masonry-item:hover > div:nth-child(3) { opacity: 1 !important; }
            .masonry-item:hover > div:nth-child(4) { opacity: 1 !important; }
          `}</style>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            style={{ position: 'fixed', inset: 0, zIndex: 60, background: 'rgba(61,53,48,0.9)', backdropFilter: 'blur(12px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={e => e.stopPropagation()}
              style={{ position: 'relative', borderRadius: '1.25rem', overflow: 'hidden', maxWidth: '56rem', width: '100%' }}
            >
              <img src={lightbox.src} alt={lightbox.alt} style={{ width: '100%', maxHeight: '85vh', objectFit: 'contain', display: 'block' }} />
              <button
                onClick={() => setLightbox(null)}
                style={{ position: 'absolute', top: '1rem', right: '1rem', width: '2.5rem', height: '2.5rem', borderRadius: '50%', background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(4px)', border: '1px solid rgba(255,255,255,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'white' }}
              >
                <FiX size={18} />
              </button>
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1.25rem 1.5rem', background: 'linear-gradient(to top, rgba(61,53,48,0.75), transparent)' }}>
                <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.1rem', color: '#FEFAF4', margin: 0 }}>{lightbox.category}</p>

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  )
}
