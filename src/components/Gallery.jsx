import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiX, FiZoomIn } from 'react-icons/fi'

const galleryItems = [
  {
    src: '/gallery_spa_room.png',
    alt: 'Luxury spa treatment room at Serenity Luxe',
    label: 'Spa Treatment Room',
    span: 'tall',
  },
  {
    src: '/gallery_hair_salon.png',
    alt: 'Premium hair salon station at Serenity Luxe',
    label: 'Hair Styling Studio',
    span: 'normal',
  },
  {
    src: '/gallery_couple_spa.png',
    alt: 'Romantic couple spa suite at Serenity Luxe',
    label: 'Couple Spa Suite',
    span: 'normal',
  },
  {
    src: '/gallery_facial.png',
    alt: 'Luxury facial treatment at Serenity Luxe Spa',
    label: 'Facial Treatments',
    span: 'tall',
  },
  {
    src: '/gallery_manicure.png',
    alt: 'Elegant manicure station at Serenity Luxe',
    label: 'Nail & Beauty Bar',
    span: 'normal',
  },
  {
    src: '/gallery_relaxation.png',
    alt: 'Relaxation lounge at Serenity Luxe Spa',
    label: 'Relaxation Lounge',
    span: 'normal',
  },
  {
    src: '/Spa_3.png',
    alt: 'Serenity Luxe Salon & Spa entrance in Pimple Nilakh Pune',
    label: 'Our Storefront',
    span: 'wide',
  },
]

export default function Gallery() {
  const [lightboxImg, setLightboxImg] = useState(null)

  return (
    <section id="gallery" className="section-pad bg-ivory">
      <div className="container-luxe">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="gold-label mb-3">Visual Journey</p>
          <h2 className="heading-section mb-4">A Glimpse Inside</h2>
          <div className="gold-divider mb-6" />
          <p className="subtext max-w-xl mx-auto">
            Step inside Serenity Luxe and experience the beauty of our thoughtfully
            designed spaces, treatments and ambience.
          </p>
        </motion.div>

        {/* Masonry Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="masonry-grid"
        >
          {galleryItems.map((item, i) => (
            <motion.div
              key={i}
              className="masonry-item group relative rounded-2xl overflow-hidden cursor-pointer shadow-card hover:shadow-card-hover"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              onClick={() => setLightboxImg(item)}
              whileHover={{ scale: 1.01 }}
            >
              <img
                src={item.src}
                alt={item.alt}
                className="w-full object-cover transition-transform duration-700 group-hover:scale-110"
                style={{
                  height: item.span === 'tall' ? '420px' : '280px',
                }}
                loading="lazy"
              />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

              {/* Zoom icon */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/40">
                  <FiZoomIn size={20} className="text-white" />
                </div>
              </div>

              {/* Label */}
              <div className="absolute bottom-0 left-0 right-0 px-4 py-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="font-heading text-sm text-ivory font-medium">{item.label}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-charcoal/90 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setLightboxImg(null)}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative max-w-4xl max-h-[90vh] rounded-2xl overflow-hidden"
              onClick={e => e.stopPropagation()}
            >
              <img
                src={lightboxImg.src}
                alt={lightboxImg.alt}
                className="max-w-full max-h-[85vh] object-contain"
              />
              <button
                onClick={() => setLightboxImg(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/40 transition-colors"
              >
                <FiX size={18} className="text-white" />
              </button>
              <div className="absolute bottom-0 left-0 right-0 px-6 py-4 bg-gradient-to-t from-charcoal/80">
                <p className="font-heading text-lg text-ivory">{lightboxImg.label}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
