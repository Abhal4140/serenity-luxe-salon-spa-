import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  GiScissors, GiFlowerPot, GiLotus, GiHeartWings,
  GiComb, GiBodyHeight, GiLinkedRings
} from 'react-icons/gi'
import {
  FaSpa, FaLeaf, FaFire, FaWater, FaStar, FaHandSparkles
} from 'react-icons/fa'
import { MdFace, MdSelfImprovement } from 'react-icons/md'

const categories = [
  {
    id: 'hair',
    label: 'Hair Services',
    icon: <GiScissors />,
    description: 'Expert styling and treatments for every hair type',
    services: [
      { name: 'Haircut & Styling', desc: 'Precision cuts tailored to your face shape and lifestyle', icon: <GiScissors /> },
      { name: 'Hair Spa', desc: 'Deep nourishment and repair treatment for lustrous hair', icon: <GiLotus /> },
      { name: 'Hair Coloring', desc: 'Global, highlights, balayage with premium color brands', icon: <FaFire /> },
      { name: 'Keratin Treatment', desc: 'Frizz-free, smooth and manageable hair for months', icon: <FaWater /> },
      { name: 'Hair Smoothening', desc: 'Permanent straightening for silky, sleek results', icon: <GiComb /> },
    ]
  },
  {
    id: 'beauty',
    label: 'Beauty Services',
    icon: <MdFace />,
    description: 'Glow-enhancing treatments for your skin and body',
    services: [
      { name: 'Facials', desc: 'Customized facials for deep cleansing and radiant glow', icon: <MdFace /> },
      { name: 'Cleanup', desc: 'Refreshing skin cleanup to remove impurities and brighten', icon: <GiFlowerPot /> },
      { name: 'Manicure', desc: 'Premium nail care and hand treatment for beautiful hands', icon: <FaHandSparkles /> },
      { name: 'Pedicure', desc: 'Soothing foot care ritual with exfoliation and moisturizing', icon: <FaSpa /> },
      { name: 'Waxing', desc: 'Gentle and effective hair removal with premium wax', icon: <FaLeaf /> },
      { name: 'Threading', desc: 'Precise eyebrow and face threading for defined beauty', icon: <FaStar /> },
    ]
  },
  {
    id: 'spa',
    label: 'Spa & Wellness',
    icon: <MdSelfImprovement />,
    description: 'Immersive body therapies for deep relaxation',
    services: [
      { name: 'Balinese Massage', desc: 'Traditional Balinese techniques combining acupressure and aromatherapy', icon: <GiLotus /> },
      { name: 'Swedish Massage', desc: 'Classic full-body massage for total stress relief and relaxation', icon: <FaSpa /> },
      { name: 'Deep Tissue Massage', desc: 'Targets deep muscle knots and chronic tension with firm pressure', icon: <GiBodyHeight /> },
      { name: 'Aromatherapy Massage', desc: 'Essential oil infused massage for emotional balance and calm', icon: <GiFlowerPot /> },
      { name: 'Body Polishing', desc: 'Full-body exfoliation for silky smooth, glowing skin', icon: <FaLeaf /> },
      { name: 'Head Massage', desc: 'Scalp and temple massage to release tension and improve circulation', icon: <MdSelfImprovement /> },
      { name: 'Foot Reflexology', desc: 'Therapeutic pressure on foot points to restore energy balance', icon: <FaWater /> },
    ]
  },
  {
    id: 'couple',
    label: 'Couple Experiences',
    icon: <GiHeartWings />,
    description: 'Shared wellness journeys for couples to unwind together',
    services: [
      { name: 'Couple Spa Packages', desc: 'Side-by-side massage and spa rituals in our private couple suite', icon: <GiHeartWings /> },
      { name: 'Relaxation Sessions', desc: 'Curated relaxation experience with aromatherapy and herbal teas', icon: <GiLotus /> },
      { name: 'Special Occasion Packages', desc: 'Anniversary, honeymoon and celebration spa packages', icon: <FaStar /> },
    ]
  }
]

const tabColors = {
  hair: 'from-amber-50 to-cream',
  beauty: 'from-rose-50 to-cream',
  spa: 'from-sage-light/20 to-cream',
  couple: 'from-pink-50 to-cream',
}

export default function Services() {
  const [activeTab, setActiveTab] = useState('hair')

  const activeCategory = categories.find(c => c.id === activeTab)

  return (
    <section id="services" className="section-pad bg-section-alt">
      <div className="container-luxe">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="gold-label mb-3">What We Offer</p>
          <h2 className="heading-section mb-4">Our Services</h2>
          <div className="gold-divider mb-6" />
          <p className="subtext max-w-xl mx-auto">
            From expert hair care to transformative spa rituals — every service is
            designed with precision, care and a touch of luxury.
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-body font-medium transition-all duration-300 ${
                activeTab === cat.id
                  ? 'bg-champagne text-ivory shadow-luxury'
                  : 'bg-white text-taupe border border-beige hover:border-champagne hover:text-champagne'
              }`}
            >
              <span className="text-base">{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Service Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            {/* Category descriptor */}
            <div className="text-center mb-10">
              <p className="subtext italic">{activeCategory.description}</p>
            </div>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {activeCategory.services.map((service, i) => (
                <motion.div
                  key={service.name}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  className="group relative bg-white rounded-2xl p-6 border border-beige/60 hover:border-champagne/40 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-400 overflow-hidden cursor-default"
                >
                  {/* Decorative corner */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-champagne/5 to-transparent rounded-bl-full" />

                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-cream flex items-center justify-center text-champagne text-xl mb-4 group-hover:bg-champagne/10 transition-colors duration-300">
                    {service.icon}
                  </div>

                  {/* Content */}
                  <h3 className="heading-card mb-2 group-hover:text-champagne transition-colors duration-300">
                    {service.name}
                  </h3>
                  <p className="font-body text-sm text-taupe leading-relaxed">
                    {service.desc}
                  </p>

                  {/* Bottom accent */}
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-champagne/0 via-champagne/60 to-champagne/0 opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Book CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-center mt-14"
        >
          <button
            onClick={() => document.getElementById('appointment')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary"
          >
            Book Any Service
          </button>
        </motion.div>
      </div>
    </section>
  )
}
