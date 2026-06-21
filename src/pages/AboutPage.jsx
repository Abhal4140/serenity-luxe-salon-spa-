import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { FaSpa, FaLeaf } from 'react-icons/fa'
import { FiCalendar as FiCal, FiArrowRight as FiArr } from 'react-icons/fi'
import SEOMeta from '../components/SEOMeta'
import PageTransition from '../components/PageTransition'
import PageHero from '../components/PageHero'

const stats = [
  { value: '5+', label: 'Years of Excellence' },
  { value: '500+', label: 'Happy Clients' },
  { value: '20+', label: 'Expert Services' },
  { value: '100%', label: 'Premium Products' },
]

const team = [
  { name: 'Head Therapist', role: 'Spa & Wellness', specialty: 'Balinese & Swedish Massage', years: '8+ years' },
  { name: 'Senior Stylist', role: 'Hair Services', specialty: 'Color & Keratin Treatments', years: '6+ years' },
  { name: 'Beauty Specialist', role: 'Skin & Beauty', specialty: 'Facials & Advanced Skincare', years: '5+ years' },
  { name: 'Nail Artist', role: 'Nail & Beauty Bar', specialty: 'Manicure & Pedicure', years: '4+ years' },
]

const values = [
  { emoji: '✨', title: 'Excellence', desc: 'We pursue the highest standards in every service, every session, every day.' },
  { emoji: '🌿', title: 'Holistic Wellness', desc: 'We believe beauty is an expression of inner wellness and total self-care.' },
  { emoji: '🤝', title: 'Personalization', desc: 'Every guest is unique. We tailor each experience to your specific needs.' },
  { emoji: '🛡️', title: 'Hygiene & Safety', desc: 'Your health is our priority. We follow strict sanitization protocols.' },
]

export default function AboutPage() {
  const navigate = useNavigate()

  return (
    <PageTransition>
      <SEOMeta
        title="About Us – Serenity Luxe Salon & Spa | Our Story & Team"
        description="Learn about Serenity Luxe Salon and Spa — our story, our team and our commitment to delivering the most luxurious wellness experiences in Pimple Nilakh, Pune."
        keywords="about serenity luxe, luxury spa pune story, wellness team pimple nilakh"
      />

      <PageHero
        tag="Our Story"
        title="Where Beauty Meets Wellness"
        subtitle="A sanctuary in the heart of Pimple Nilakh where every guest feels genuinely cared for, beautifully transformed and deeply at ease."
      />

      {/* Brand Story */}
      <section style={{ background: '#FEFAF4', padding: '5rem 0' }}>
        <div className="container-luxe">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.75 }}
              style={{ position: 'relative' }}
            >
              <div style={{ borderRadius: '2rem', overflow: 'hidden', aspectRatio: '4/5', boxShadow: '0 8px 50px rgba(160,120,85,0.15)' }}>
                <img
                  src="/gallery_relaxation.png"
                  alt="Serenity Luxe Salon and Spa relaxation space — premium wellness ambience in Pimple Nilakh Pune"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(61,53,48,0.15), transparent)' }} />
              </div>
              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }} whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }} transition={{ delay: 0.35, duration: 0.5 }}
                style={{ position: 'absolute', bottom: '-1.5rem', right: '1rem', background: 'white', borderRadius: '1.25rem', padding: '1rem 1.5rem', boxShadow: '0 4px 30px rgba(160,120,85,0.15)', border: '1px solid rgba(232,220,207,0.6)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}
              >
                <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '50%', background: 'rgba(201,169,110,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>
                  🌟
                </div>
                <div>
                  <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.5rem', fontWeight: 500, color: '#3D3530', margin: 0, lineHeight: 1 }}>500+</p>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.75rem', color: '#9C8B7A', margin: 0 }}>Happy Clients</p>
                </div>
              </motion.div>
              {/* Decorative rings */}
              <div style={{ position: 'absolute', top: '-1.5rem', left: '-1.5rem', width: '5rem', height: '5rem', borderRadius: '50%', border: '2px solid rgba(201,169,110,0.2)', pointerEvents: 'none' }} />
              <div style={{ position: 'absolute', top: '-0.75rem', left: '-0.75rem', width: '2.5rem', height: '2.5rem', borderRadius: '50%', border: '1px solid rgba(201,169,110,0.3)', pointerEvents: 'none' }} />
            </motion.div>

            {/* Story Text */}
            <motion.div
              initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.75, delay: 0.1 }}
            >
              <p className="gold-label" style={{ marginBottom: '1rem' }}>Our Journey</p>
              <h2 className="heading-section" style={{ marginBottom: '1.5rem' }}>Born from a Vision of Genuine Care</h2>
              <div className="gold-divider" style={{ margin: '0 0 2rem' }} />
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '2rem' }}>
                {[
                  'Serenity Luxe Salon and Spa was born from a singular vision — to create a sanctuary in Pimple Nilakh where every guest feels genuinely cared for, beautifully transformed and deeply at ease.',
                  'Nestled in the heart of Vishal Nagar, our space has been meticulously designed to evoke the warmth and tranquility of a boutique wellness resort. From the moment you arrive, the experience is immersive — from our curated aromas and soft lighting to our attentive, professional team.',
                  'We believe that beauty is not just skin deep. Every treatment at Serenity Luxe is a holistic ritual — designed to restore balance, renew confidence and leave you feeling your absolute best, inside and out.',
                ].map((text, i) => (
                  <p key={i} className="subtext" style={{ margin: 0 }}>{text}</p>
                ))}
              </div>
              {/* Brand quote */}
              <div style={{ padding: '1.25rem 1.5rem', background: '#F5EFE6', borderRadius: '1rem', borderLeft: '3px solid #C9A96E', marginBottom: '2rem' }}>
                <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.2rem', fontStyle: 'italic', color: '#3D3530', margin: 0 }}>
                  "Every visit is a journey of rejuvenation, crafted entirely for you."
                </p>
              </div>
              {/* Stats row */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.75rem' }}>
                {stats.map((s, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.08 }}
                    style={{ textAlign: 'center', padding: '1rem 0.5rem', background: 'white', borderRadius: '1rem', border: '1px solid rgba(232,220,207,0.5)' }}
                  >
                    <p className="text-gradient-gold" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.75rem', fontWeight: 500, margin: '0 0 0.25rem' }}>{s.value}</p>
                    <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.7rem', color: '#9C8B7A', margin: 0 }}>{s.label}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section style={{ background: '#F5EFE6', padding: '5rem 0' }}>
        <div className="container-luxe">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.65 }} style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <p className="gold-label" style={{ marginBottom: '0.75rem' }}>What We Stand For</p>
            <h2 className="heading-section" style={{ marginBottom: '1rem' }}>Our Values</h2>
            <div className="gold-divider" style={{ marginBottom: '1.5rem' }} />
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem' }}>
            {values.map((v, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.55 }}
                style={{ background: 'white', borderRadius: '1.5rem', padding: '2rem 1.5rem', border: '1px solid rgba(232,220,207,0.5)', textAlign: 'center' }}
                whileHover={{ y: -5, boxShadow: '0 10px 35px rgba(60,50,40,0.1)' }}
              >
                <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{v.emoji}</div>
                <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.3rem', fontWeight: 500, color: '#3D3530', marginBottom: '0.75rem' }}>{v.title}</h3>
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', color: '#9C8B7A', lineHeight: '1.65', margin: 0 }}>{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Preview */}
      <section style={{ background: '#FEFAF4', padding: '5rem 0' }}>
        <div className="container-luxe">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.65 }} style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <p className="gold-label" style={{ marginBottom: '0.75rem' }}>The Professionals</p>
            <h2 className="heading-section" style={{ marginBottom: '1rem' }}>Our Expert Team</h2>
            <div className="gold-divider" style={{ marginBottom: '1.5rem' }} />
            <p className="subtext" style={{ maxWidth: '32rem', margin: '0 auto' }}>Certified professionals with years of training in premium techniques, dedicated to bringing out your best.</p>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem' }}>
            {team.map((member, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.55 }}
                style={{ background: 'white', borderRadius: '1.5rem', padding: '2rem 1.5rem', border: '1px solid rgba(232,220,207,0.5)', textAlign: 'center' }}
              >
                <div style={{ width: '4rem', height: '4rem', borderRadius: '50%', background: 'linear-gradient(135deg, #C9A96E, #B8860B)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem', boxShadow: '0 4px 15px rgba(201,169,110,0.25)' }}>
                  <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.25rem', fontWeight: 600, color: '#FEFAF4' }}>{member.name[0]}</span>
                </div>
                <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.2rem', fontWeight: 500, color: '#3D3530', marginBottom: '0.25rem' }}>{member.name}</h3>
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.8rem', color: '#C9A96E', fontWeight: 500, marginBottom: '0.75rem' }}>{member.role}</p>
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.8rem', color: '#9C8B7A', marginBottom: '0.5rem' }}>{member.specialty}</p>
                <span style={{ display: 'inline-block', background: '#F5EFE6', color: '#9C8B7A', fontFamily: 'Inter, sans-serif', fontSize: '0.7rem', padding: '0.2rem 0.625rem', borderRadius: '9999px' }}>
                  {member.years}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: '#F5EFE6', padding: '4rem 0' }}>
        <div className="container-luxe" style={{ textAlign: 'center' }}>
          <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '2.25rem', fontWeight: 300, color: '#3D3530', marginBottom: '1rem' }}>Come Experience It Yourself</h3>
          <p className="subtext" style={{ maxWidth: '30rem', margin: '0 auto 2rem' }}>Book an appointment and let our team craft a personalized wellness experience just for you.</p>
          <button onClick={() => navigate('/contact')} className="btn-primary">
            <FiCal size={16} /> Book an Appointment <FiArr size={15} />
          </button>
        </div>
      </section>
    </PageTransition>
  )
}
