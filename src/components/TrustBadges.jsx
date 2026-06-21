import { motion } from 'framer-motion'
import { FiCalendar, FiPhone } from 'react-icons/fi'
import {
  FaWhatsapp, FaStar, FaUserTie, FaLeaf, FaHeart, FaGem, FaAward
} from 'react-icons/fa'

const trustItems = [
  { icon: <FaUserTie />, label: 'Professional Therapists' },
  { icon: <FaGem />, label: 'Premium Ambience' },
  { icon: <FaHeart />, label: 'Couple-Friendly Spa' },
  { icon: <FaLeaf />, label: 'Personalized Treatments' },
  { icon: <FaAward />, label: 'Highly Rated Experience' },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
}

export default function TrustBadges() {
  const scrollToBooking = () => {
    document.getElementById('appointment')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="trust" className="bg-ivory section-pad">
      <div className="container-luxe">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={containerVariants}
          className="text-center max-w-3xl mx-auto"
        >
          {/* Gold label */}
          <motion.p variants={itemVariants} className="gold-label mb-4">
            Pimple Nilakh · Pune
          </motion.p>

          {/* Main Headline */}
          <motion.h1
            variants={itemVariants}
            className="heading-display mb-6 text-balance"
          >
            Experience Luxury,{' '}
            <em className="italic text-gradient-gold">Relaxation</em>{' '}
            & Beauty
          </motion.h1>

          {/* Gold divider */}
          <motion.div variants={itemVariants} className="gold-divider mb-8" />

          {/* Subheading */}
          <motion.p
            variants={itemVariants}
            className="subtext max-w-2xl mx-auto mb-10"
          >
            Premium salon, spa and wellness experiences crafted to rejuvenate your
            mind, body and confidence. Where every visit is a journey of self-care.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-16"
          >
            <button onClick={scrollToBooking} className="btn-primary">
              <FiCalendar size={16} />
              Book Appointment
            </button>
            <a href="tel:+918390700050" className="btn-outline">
              <FiPhone size={16} />
              Call Now
            </a>
            <a
              href="https://wa.me/918390700050?text=Hi%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20Serenity%20Luxe."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#25D366] text-white text-sm font-body font-medium tracking-wide transition-all duration-300 hover:opacity-90 hover:-translate-y-0.5 hover:shadow-lg"
            >
              <FaWhatsapp size={18} />
              WhatsApp Us
            </a>
          </motion.div>

          {/* Star rating strip */}
          <motion.div variants={itemVariants} className="flex items-center justify-center gap-1.5 mb-10">
            {[1,2,3,4,5].map(i => (
              <FaStar key={i} size={18} className="text-champagne" />
            ))}
            <span className="ml-2 font-body text-sm text-taupe">Highly Rated on Google</span>
          </motion.div>
        </motion.div>

        {/* Trust Badges */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={containerVariants}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4"
        >
          {trustItems.map((item, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="flex flex-col items-center gap-3 py-6 px-4 bg-cream rounded-2xl border border-beige/50 hover:border-champagne/40 hover:shadow-card transition-all duration-300 group"
            >
              <div className="w-11 h-11 rounded-full bg-champagne/10 flex items-center justify-center text-champagne group-hover:bg-champagne/20 transition-colors duration-300">
                <span className="text-xl">{item.icon}</span>
              </div>
              <span className="font-body text-xs text-center text-taupe leading-tight font-medium">
                {item.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
