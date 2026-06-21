import { motion } from 'framer-motion'

/**
 * Reusable page hero banner shown at the top of inner pages.
 * Props: title, subtitle, tag, bgColor
 */
export default function PageHero({ tag, title, subtitle, bgColor = 'bg-cream' }) {
  return (
    <section className={`${bgColor} pt-36 pb-20 relative overflow-hidden`}>
      {/* Decorative circles */}
      <div style={{
        position: 'absolute', top: '-4rem', right: '-4rem',
        width: '20rem', height: '20rem', borderRadius: '50%',
        background: 'rgba(201,169,110,0.07)', pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute', bottom: '-2rem', left: '-3rem',
        width: '14rem', height: '14rem', borderRadius: '50%',
        background: 'rgba(143,175,138,0.07)', pointerEvents: 'none'
      }} />

      <div className="container-luxe relative text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="gold-label mb-4"
        >
          {tag}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="heading-display mb-6 text-balance"
          style={{ maxWidth: '48rem', margin: '0 auto 1.5rem' }}
        >
          {title}
        </motion.h1>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="gold-divider mb-6"
        />
        {subtitle && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="subtext"
            style={{ maxWidth: '36rem', margin: '0 auto' }}
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  )
}
