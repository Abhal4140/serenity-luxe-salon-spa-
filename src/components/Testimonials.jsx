import { motion } from 'framer-motion'
import { FaStar, FaQuoteLeft } from 'react-icons/fa'

const reviews = [
  {
    name: 'Priya Sharma',
    role: 'Regular Client',
    rating: 5,
    text: 'Serenity Luxe is hands-down the best salon experience in Pune. The ambience is absolutely stunning and the therapists are incredibly skilled. My Balinese massage left me feeling completely rejuvenated!',
    service: 'Balinese Massage',
    initials: 'PS',
    color: 'bg-champagne',
  },
  {
    name: 'Rahul & Neha Verma',
    role: 'Couple',
    rating: 5,
    text: 'We booked the couple spa package for our anniversary and it was truly magical. The private room, the aromas, the personalized attention — everything was flawless. Already planning our next visit!',
    service: 'Couple Spa Package',
    initials: 'RV',
    color: 'bg-sage',
  },
  {
    name: 'Anita Kulkarni',
    role: 'Baner Resident',
    rating: 5,
    text: 'The facial treatment here is unlike anything I\'ve experienced. The products used are premium and the results are visible instantly. The staff is warm, professional and attentive. Highly recommend!',
    service: 'Premium Facial',
    initials: 'AK',
    color: 'bg-taupe',
  },
  {
    name: 'Vikram Mehta',
    role: 'Wakad Professional',
    rating: 5,
    text: 'Best deep tissue massage I\'ve had. The therapist understood exactly where my stress points were and worked them perfectly. Clean, hygienic and very professional setup. Will definitely be back!',
    service: 'Deep Tissue Massage',
    initials: 'VM',
    color: 'bg-wood',
  },
  {
    name: 'Sneha Patil',
    role: 'Pimple Nilakh',
    rating: 5,
    text: 'Finally a salon in the area that matches the quality you\'d expect from a luxury resort! The keratin treatment transformed my hair completely. The atmosphere is so calming and elegant.',
    service: 'Keratin Treatment',
    initials: 'SP',
    color: 'bg-champagne',
  },
  {
    name: 'Deepa & Arun Joshi',
    role: 'Aundh Residents',
    rating: 5,
    text: 'Visited for our first wedding anniversary. The couple relaxation package was perfect — rose petals, herbal teas, personalized attention. Serenity Luxe really understands what luxury means!',
    service: 'Anniversary Package',
    initials: 'DJ',
    color: 'bg-sage',
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } }
}
const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-pad bg-section-alt overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #C9A96E 1px, transparent 0)', backgroundSize: '32px 32px' }} />

      <div className="container-luxe relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="gold-label mb-3">Client Love</p>
          <h2 className="heading-section mb-4">What Our Guests Say</h2>
          <div className="gold-divider mb-6" />
          <p className="subtext max-w-xl mx-auto">
            Real experiences from our beloved clients across Pimple Nilakh,
            Baner, Wakad and Aundh.
          </p>
        </motion.div>

        {/* Reviews Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              className="group relative bg-white rounded-2xl p-6 border border-beige/60 hover:border-champagne/30 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-400 flex flex-col"
            >
              {/* Quote icon */}
              <div className="mb-4">
                <FaQuoteLeft className="text-champagne/25 text-4xl" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: review.rating }).map((_, si) => (
                  <FaStar key={si} size={14} className="text-champagne" />
                ))}
              </div>

              {/* Review text */}
              <p className="font-body text-sm text-taupe leading-relaxed flex-1 mb-5 italic">
                "{review.text}"
              </p>

              {/* Service tag */}
              <div className="mb-5">
                <span className="tag-badge">{review.service}</span>
              </div>

              {/* Divider */}
              <div className="h-px bg-beige mb-4" />

              {/* Reviewer info */}
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full ${review.color} flex items-center justify-center`}>
                  <span className="font-heading text-sm font-medium text-ivory">{review.initials}</span>
                </div>
                <div>
                  <p className="font-body text-sm font-medium text-charcoal">{review.name}</p>
                  <p className="font-body text-xs text-taupe">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-center mt-14"
        >
          <p className="subtext mb-5">Ready to write your own Serenity story?</p>
          <button
            onClick={() => document.getElementById('appointment')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary"
          >
            Book Your Experience
          </button>
        </motion.div>
      </div>
    </section>
  )
}
