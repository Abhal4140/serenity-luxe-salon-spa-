import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  FiCalendar, FiPhone, FiArrowRight
} from 'react-icons/fi'
import {
  FaWhatsapp, FaStar, FaGem, FaUserTie, FaShieldAlt, FaCog,
  FaCouch, FaHeart, FaLeaf
} from 'react-icons/fa'
import { GiScissors, GiLotus, GiHeartWings } from 'react-icons/gi'
import { MdFace, MdSelfImprovement } from 'react-icons/md'
import Hero from '../components/Hero'
import SEOMeta from '../components/SEOMeta'
import PageTransition from '../components/PageTransition'

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } }
}
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
}

const featuredServices = [
  {
    icon: <GiScissors size={28} />,
    title: 'Hair Services',
    desc: 'Expert cuts, color, keratin treatments and hair spa for every hair type.',
    tag: 'Most Popular',
  },
  {
    icon: <MdFace size={28} />,
    title: 'Beauty Services',
    desc: 'Radiant facials, manicure, pedicure, waxing and threading by certified estheticians.',
  },
  {
    icon: <MdSelfImprovement size={28} />,
    title: 'Spa & Wellness',
    desc: 'Balinese, Swedish and Deep Tissue massages to restore body and mind.',
  },
  {
    icon: <GiHeartWings size={28} />,
    title: 'Couple Experiences',
    desc: 'Private couple suites, aromatherapy and special occasion wellness packages.',
    tag: 'Premium',
  },
]

const whyItems = [
  { icon: <FaGem />, title: 'Luxury Ambience', desc: 'Thoughtfully designed interiors that calm the senses.' },
  { icon: <FaUserTie />, title: 'Expert Professionals', desc: 'Certified therapists with years of premium training.' },
  { icon: <FaShieldAlt />, title: 'Premium Hygiene', desc: 'Hospital-grade sanitization for your health and safety.' },
  { icon: <FaHeart />, title: 'Couple-Friendly', desc: 'Private couple suites for shared, intimate experiences.' },
  { icon: <FaLeaf />, title: 'Premium Products', desc: 'Professional-grade products for lasting beauty results.' },
  { icon: <FaCog />, title: 'Modern Equipment', desc: 'Latest tools and technology for superior results.' },
]

const reviewsPreview = [
  {
    name: 'Priya Sharma', initials: 'PS', rating: 5,
    text: 'Serenity Luxe is hands-down the best salon experience in Pune. The ambience is absolutely stunning and the therapists are incredibly skilled.',
    service: 'Balinese Massage',
  },
  {
    name: 'Rahul & Neha Verma', initials: 'RV', rating: 5,
    text: 'We booked the couple spa package for our anniversary and it was truly magical. The private room, the aromas — everything was flawless.',
    service: 'Couple Spa Package',
  },
  {
    name: 'Anita Kulkarni', initials: 'AK', rating: 5,
    text: 'The facial treatment here is unlike anything I\'ve experienced. Visible results instantly. The staff is warm, professional and attentive.',
    service: 'Premium Facial',
  },
]

export default function HomePage() {
  const navigate = useNavigate()

  return (
    <PageTransition>
      <SEOMeta
        title="Serenity Luxe Salon & Spa – Luxury Wellness | Pimple Nilakh, Pune"
        description="Premium salon, spa and wellness experiences in Pimple Nilakh, Pune. Hair, beauty, massage, couple spa and more. Book your appointment today."
        keywords="salon spa pimple nilakh, luxury spa pune, couple spa pune, hair salon baner, serenity luxe"
      />

      {/* ── HERO ── */}
      <Hero />

      {/* ── INTRO / TRUST SECTION ── */}
      <section style={{ background: '#FEFAF4', padding: '5rem 0 4rem' }}>
        <div className="container-luxe">
          <motion.div
            initial="hidden" whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={stagger}
            style={{ textAlign: 'center', maxWidth: '48rem', margin: '0 auto' }}
          >
            <motion.p variants={fadeUp} className="gold-label" style={{ marginBottom: '1rem' }}>Pimple Nilakh · Pune</motion.p>
            <motion.h1 variants={fadeUp} className="heading-display" style={{ marginBottom: '1.5rem' }}>
              Experience Luxury,{' '}
              <em className="text-gradient-gold" style={{ fontStyle: 'italic' }}>Relaxation</em>{' '}
              & Beauty
            </motion.h1>
            <motion.div variants={fadeUp} className="gold-divider" style={{ marginBottom: '2rem' }} />
            <motion.p variants={fadeUp} className="subtext" style={{ marginBottom: '2.5rem' }}>
              Premium salon, spa and wellness experiences crafted to rejuvenate your mind, body and confidence. Where every visit is a journey of self-care.
            </motion.p>
            {/* CTAs */}
            <motion.div variants={fadeUp} style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '0.875rem', marginBottom: '3rem' }}>
              <button onClick={() => navigate('/contact')} className="btn-primary">
                <FiCalendar size={16} /> Book Appointment
              </button>
              <a href="tel:+918390700050" className="btn-outline">
                <FiPhone size={16} /> Call Now
              </a>
              <a
                href="https://wa.me/918390700050?text=Hi%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20Serenity%20Luxe."
                target="_blank" rel="noopener noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.875rem 1.75rem', borderRadius: '9999px', background: '#25D366', color: 'white', fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', fontWeight: 500, textDecoration: 'none', transition: 'opacity 0.2s' }}
              >
                <FaWhatsapp size={18} /> WhatsApp Us
              </a>
            </motion.div>
            {/* Stars */}
            <motion.div variants={fadeUp} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.375rem' }}>
              {[1,2,3,4,5].map(i => <FaStar key={i} size={18} color="#C9A96E" />)}
              <span style={{ marginLeft: '0.5rem', fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', color: '#9C8B7A' }}>Highly Rated on Google</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── FEATURED SERVICES ── */}
      <section style={{ background: '#F5EFE6', padding: '5rem 0' }}>
        <div className="container-luxe">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.65 }} style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <p className="gold-label" style={{ marginBottom: '0.75rem' }}>What We Offer</p>
            <h2 className="heading-section" style={{ marginBottom: '1rem' }}>Our Services</h2>
            <div className="gold-divider" style={{ marginBottom: '1.5rem' }} />
            <p className="subtext" style={{ maxWidth: '32rem', margin: '0 auto' }}>
              From expert hair care to transformative spa rituals — every service is designed with precision, care and a touch of luxury.
            </p>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem', marginBottom: '3rem' }}>
            {featuredServices.map((svc, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.55 }}
                onClick={() => navigate('/services')}
                style={{ background: 'white', borderRadius: '1.5rem', padding: '1.75rem', border: '1px solid rgba(232,220,207,0.6)', cursor: 'pointer', transition: 'all 0.35s ease', position: 'relative', overflow: 'hidden' }}
                whileHover={{ y: -6, boxShadow: '0 12px 40px rgba(60,50,40,0.13)' }}
              >
                {svc.tag && (
                  <span style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'rgba(201,169,110,0.12)', color: '#C9A96E', fontSize: '0.65rem', fontFamily: 'Inter, sans-serif', padding: '0.2rem 0.6rem', borderRadius: '9999px', fontWeight: 500, letterSpacing: '0.08em' }}>
                    {svc.tag}
                  </span>
                )}
                <div style={{ width: '3rem', height: '3rem', borderRadius: '0.875rem', background: '#F5EFE6', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#C9A96E', marginBottom: '1.25rem' }}>
                  {svc.icon}
                </div>
                <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.3rem', fontWeight: 500, color: '#3D3530', marginBottom: '0.625rem' }}>{svc.title}</h3>
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', color: '#9C8B7A', lineHeight: '1.7', marginBottom: '1.25rem' }}>{svc.desc}</p>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.375rem', fontFamily: 'Inter, sans-serif', fontSize: '0.8rem', color: '#C9A96E', fontWeight: 500 }}>
                  Explore <FiArrowRight size={14} />
                </span>
              </motion.div>
            ))}
          </div>

          <div style={{ textAlign: 'center' }}>
            <button onClick={() => navigate('/services')} className="btn-primary">
              View All Services <FiArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section style={{ background: '#FEFAF4', padding: '5rem 0' }}>
        <div className="container-luxe">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.65 }} style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <p className="gold-label" style={{ marginBottom: '0.75rem' }}>Our Promise</p>
            <h2 className="heading-section" style={{ marginBottom: '1rem' }}>Why Choose Serenity Luxe?</h2>
            <div className="gold-divider" style={{ marginBottom: '1.5rem' }} />
            <p className="subtext" style={{ maxWidth: '32rem', margin: '0 auto' }}>
              We go beyond beauty to create experiences that restore, refresh and reconnect you with your best self.
            </p>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
            {whyItems.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.5 }}
                style={{ padding: '1.5rem', background: 'white', borderRadius: '1.25rem', border: '1px solid rgba(232,220,207,0.5)', transition: 'all 0.3s ease' }}
                whileHover={{ y: -4, boxShadow: '0 8px 30px rgba(60,50,40,0.1)' }}
              >
                <div style={{ width: '2.75rem', height: '2.75rem', borderRadius: '0.75rem', background: '#F5EFE6', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#C9A96E', fontSize: '1.15rem', marginBottom: '1rem' }}>
                  {item.icon}
                </div>
                <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.15rem', fontWeight: 500, color: '#3D3530', marginBottom: '0.4rem' }}>{item.title}</h3>
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.85rem', color: '#9C8B7A', lineHeight: '1.65' }}>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS PREVIEW ── */}
      <section style={{ background: '#F5EFE6', padding: '5rem 0' }}>
        <div className="container-luxe">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.65 }} style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <p className="gold-label" style={{ marginBottom: '0.75rem' }}>Client Love</p>
            <h2 className="heading-section" style={{ marginBottom: '1rem' }}>What Our Guests Say</h2>
            <div className="gold-divider" style={{ marginBottom: '1.5rem' }} />
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem', marginBottom: '3rem' }}>
            {reviewsPreview.map((r, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.55 }}
                style={{ background: 'white', borderRadius: '1.5rem', padding: '1.75rem', border: '1px solid rgba(232,220,207,0.55)', boxShadow: '0 2px 20px rgba(60,50,40,0.06)' }}
              >
                <div style={{ display: 'flex', gap: '0.25rem', marginBottom: '1rem' }}>
                  {Array.from({ length: r.rating }).map((_, si) => <FaStar key={si} size={14} color="#C9A96E" />)}
                </div>
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.9rem', color: '#9C8B7A', lineHeight: '1.7', fontStyle: 'italic', marginBottom: '1.25rem' }}>"{r.text}"</p>
                <span className="tag-badge">{r.service}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #E8DCCF' }}>
                  <div style={{ width: '2.25rem', height: '2.25rem', borderRadius: '50%', background: '#C9A96E', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '0.85rem', fontWeight: 600, color: '#FEFAF4' }}>{r.initials}</span>
                  </div>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', fontWeight: 500, color: '#3D3530', margin: 0 }}>{r.name}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <div style={{ textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <button onClick={() => navigate('/testimonials')} className="btn-outline">
              Read All Reviews <FiArrowRight size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* ── BOOKING CTA ── */}
      <section style={{ background: 'linear-gradient(135deg, #C9A96E 0%, #B8860B 100%)', padding: '5rem 0' }}>
        <div className="container-luxe" style={{ textAlign: 'center' }}>
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.65 }}>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.18em', color: 'rgba(254,250,244,0.7)', marginBottom: '1rem' }}>Reserve Your Ritual</p>
            <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 300, color: '#FEFAF4', marginBottom: '1.25rem' }}>
              Begin Your Wellness Journey
            </h2>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '1rem', color: 'rgba(254,250,244,0.8)', maxWidth: '32rem', margin: '0 auto 2.5rem', lineHeight: '1.7' }}>
              Book an appointment today and experience the Serenity Luxe difference. Walk in transformed.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
              <button
                onClick={() => navigate('/contact')}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '1rem 2rem', borderRadius: '9999px', background: '#FEFAF4', color: '#C9A96E', fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', fontWeight: 600, border: 'none', cursor: 'pointer', transition: 'all 0.2s ease' }}
              >
                <FiCalendar size={16} /> Book Appointment
              </button>
              <a href="https://wa.me/918390700050" target="_blank" rel="noopener noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '1rem 2rem', borderRadius: '9999px', border: '2px solid rgba(254,250,244,0.6)', color: '#FEFAF4', fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', fontWeight: 500, textDecoration: 'none', transition: 'all 0.2s ease' }}
              >
                <FaWhatsapp size={18} /> WhatsApp Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  )
}
