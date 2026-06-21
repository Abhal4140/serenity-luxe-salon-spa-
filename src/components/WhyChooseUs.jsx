import { motion } from 'framer-motion'
import {
  FaGem, FaUserTie, FaShieldAlt, FaCog, FaCouch,
  FaStar, FaHeart, FaLeaf
} from 'react-icons/fa'

const reasons = [
  {
    icon: <FaGem />,
    title: 'Luxury Ambience',
    desc: 'Thoughtfully designed interiors that calm the senses and set the mood for relaxation.',
  },
  {
    icon: <FaUserTie />,
    title: 'Experienced Professionals',
    desc: 'Certified therapists and stylists with years of training in premium techniques.',
  },
  {
    icon: <FaShieldAlt />,
    title: 'Premium Hygiene',
    desc: 'Hospital-grade sanitization protocols — your health and safety are our priority.',
  },
  {
    icon: <FaCog />,
    title: 'Modern Equipment',
    desc: 'Latest tools and technology for superior results in every service we offer.',
  },
  {
    icon: <FaCouch />,
    title: 'Comfortable Environment',
    desc: 'Plush interiors, soothing music and warm lighting for the ultimate comfort.',
  },
  {
    icon: <FaStar />,
    title: 'Customer-First Approach',
    desc: 'Personalized consultations and attentive care tailored to every individual guest.',
  },
  {
    icon: <FaHeart />,
    title: 'Couple-Friendly Rooms',
    desc: 'Private couple suites designed for shared, intimate wellness experiences.',
  },
  {
    icon: <FaLeaf />,
    title: 'Premium Products',
    desc: 'We use only the finest, professional-grade products for lasting beauty results.',
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } }
}
const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } }
}

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="section-pad bg-ivory relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-champagne/5 -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-sage/5 translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="container-luxe relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="gold-label mb-3">Our Promise</p>
          <h2 className="heading-section mb-4">Why Choose Serenity Luxe?</h2>
          <div className="gold-divider mb-6" />
          <p className="subtext max-w-xl mx-auto">
            We go beyond beauty to create experiences that restore, refresh
            and reconnect you with your best self.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={containerVariants}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {reasons.map((reason, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              className="group relative p-6 bg-white rounded-2xl border border-beige/60 hover:border-champagne/40 shadow-card hover:shadow-card-hover hover:-translate-y-1.5 transition-all duration-400 overflow-hidden"
            >
              {/* Top accent */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-champagne/0 via-champagne to-champagne/0 opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-cream text-champagne text-xl flex items-center justify-center mb-4 group-hover:bg-champagne group-hover:text-ivory transition-all duration-300">
                {reason.icon}
              </div>

              <h3 className="font-heading text-lg font-medium text-charcoal mb-2 leading-tight">
                {reason.title}
              </h3>
              <p className="font-body text-sm text-taupe leading-relaxed">
                {reason.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom strip */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-4 px-8 py-4 bg-cream rounded-2xl border border-beige">
            <div className="flex items-center gap-1">
              {[1,2,3,4,5].map(i => (
                <span key={i} className="text-champagne">★</span>
              ))}
            </div>
            <span className="font-body text-sm text-taupe">
              Loved by <strong className="text-champagne">500+</strong> happy clients in Pune
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
