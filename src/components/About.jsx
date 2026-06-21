import { motion } from 'framer-motion'
import { FaLeaf, FaSpa } from 'react-icons/fa'

const stats = [
  { value: '5+', label: 'Years of Excellence' },
  { value: '500+', label: 'Happy Clients' },
  { value: '20+', label: 'Expert Services' },
  { value: '100%', label: 'Premium Products' },
]

export default function About() {
  return (
    <section id="about" className="section-pad bg-section-alt overflow-hidden">
      <div className="container-luxe">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-24 items-center">

          {/* Left — Image composition */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative"
          >
            {/* Main image */}
            <div className="relative rounded-3xl overflow-hidden shadow-luxury aspect-[4/5]">
              <img
                src="/gallery_relaxation.png"
                alt="Serenity Luxe Salon & Spa relaxation space — premium wellness ambience in Pimple Nilakh Pune"
                className="w-full h-full object-cover"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/20 to-transparent" />
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="absolute -bottom-6 -right-4 sm:right-4 bg-white rounded-2xl px-6 py-4 shadow-luxury border border-beige/60"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-champagne/15 flex items-center justify-center">
                  <FaSpa className="text-champagne text-lg" />
                </div>
                <div>
                  <p className="font-heading text-2xl font-medium text-charcoal leading-none">500+</p>
                  <p className="font-body text-xs text-taupe mt-0.5">Happy Clients</p>
                </div>
              </div>
            </motion.div>

            {/* Decorative element */}
            <div className="absolute -top-6 -left-6 w-20 h-20 rounded-full border-2 border-champagne/20 pointer-events-none" />
            <div className="absolute -top-3 -left-3 w-10 h-10 rounded-full border border-champagne/30 pointer-events-none" />
          </motion.div>

          {/* Right — Story content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
          >
            <p className="gold-label mb-4">Our Story</p>

            <h2 className="heading-section mb-6 text-balance">
              Where Beauty Meets{' '}
              <em className="italic text-gradient-gold">Wellness</em>
            </h2>

            <div className="gold-divider mb-8 !mx-0" />

            <div className="space-y-5 mb-10">
              <p className="subtext">
                Serenity Luxe Salon and Spa was born from a singular vision — to create
                a sanctuary in Pimple Nilakh where every guest feels genuinely cared for,
                beautifully transformed and deeply at ease.
              </p>
              <p className="subtext">
                Nestled in the heart of Vishal Nagar, our space has been meticulously
                designed to evoke the warmth and tranquility of a boutique wellness resort.
                From the moment you arrive, the experience is immersive — from our
                curated aromas and soft lighting to our attentive, professional team.
              </p>
              <p className="subtext">
                We believe that beauty is not just skin deep. Every treatment at Serenity
                Luxe is a holistic ritual — designed to restore balance, renew confidence
                and leave you feeling your absolute best, inside and out.
              </p>
            </div>

            {/* Leaf quote */}
            <div className="flex items-start gap-3 p-5 bg-cream rounded-xl border-l-2 border-champagne mb-10">
              <FaLeaf className="text-champagne mt-0.5 flex-shrink-0" />
              <p className="font-heading text-lg italic text-charcoal leading-relaxed">
                "Every visit is a journey of rejuvenation, crafted entirely for you."
              </p>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                  className="text-center p-4 bg-ivory rounded-xl border border-beige/40"
                >
                  <p className="font-heading text-2xl font-medium text-gradient-gold">{stat.value}</p>
                  <p className="font-body text-xs text-taupe mt-1">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
