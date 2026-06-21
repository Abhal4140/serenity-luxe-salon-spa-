import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import {
  GiScissors, GiFlowerPot, GiLotus, GiHeartWings,
  GiComb, GiBodyHeight, GiLinkedRings
} from 'react-icons/gi'
import {
  FaSpa, FaLeaf, FaFire, FaWater, FaStar, FaHandSparkles
} from 'react-icons/fa'
import { FiCalendar, FiArrowRight } from 'react-icons/fi'
import { MdFace, MdSelfImprovement } from 'react-icons/md'
import SEOMeta from '../components/SEOMeta'
import PageTransition from '../components/PageTransition'
import PageHero from '../components/PageHero'

const categories = [
  {
    id: 'hair', label: 'Hair Services', icon: <GiScissors size={22} />,
    color: '#C9A96E', bgColor: 'rgba(201,169,110,0.06)',
    headline: 'Expert styling and treatments for every hair type',
    description: 'Our award-winning hair team specializes in precision cuts, transformative color and restorative treatments that bring out the best in your hair.',
    services: [
      { name: 'Haircut & Styling', desc: 'Precision cuts tailored to your face shape and lifestyle', icon: <GiScissors size={20} />, duration: '45–60 min' },
      { name: 'Hair Spa', desc: 'Deep nourishment and repair treatment for lustrous hair', icon: <GiLotus size={20} />, duration: '60–90 min' },
      { name: 'Hair Coloring', desc: 'Global, highlights, balayage with premium color brands', icon: <FaFire size={20} />, duration: '90–180 min' },
      { name: 'Keratin Treatment', desc: 'Frizz-free, smooth and manageable hair for months', icon: <FaWater size={20} />, duration: '2–3 hours' },
      { name: 'Hair Smoothening', desc: 'Permanent straightening for silky, sleek results', icon: <GiComb size={20} />, duration: '2–4 hours' },
    ]
  },
  {
    id: 'beauty', label: 'Beauty Services', icon: <MdFace size={22} />,
    color: '#9C8B7A', bgColor: 'rgba(156,139,122,0.06)',
    headline: 'Glow-enhancing treatments for your skin and beauty',
    description: 'Our beauty specialists use only premium, skin-safe products to deliver visible, lasting results — from deep cleansing facials to precision threading.',
    services: [
      { name: 'Facials', desc: 'Customized facials for deep cleansing and radiant glow', icon: <MdFace size={20} />, duration: '60–90 min' },
      { name: 'Cleanup', desc: 'Refreshing skin cleanup to remove impurities and brighten', icon: <GiFlowerPot size={20} />, duration: '30–45 min' },
      { name: 'Manicure', desc: 'Premium nail care and hand treatment for beautiful hands', icon: <FaHandSparkles size={20} />, duration: '45 min' },
      { name: 'Pedicure', desc: 'Soothing foot care ritual with exfoliation and moisturizing', icon: <FaSpa size={20} />, duration: '60 min' },
      { name: 'Waxing', desc: 'Gentle and effective hair removal with premium wax', icon: <FaLeaf size={20} />, duration: '20–60 min' },
      { name: 'Threading', desc: 'Precise eyebrow and face threading for defined beauty', icon: <FaStar size={20} />, duration: '15–30 min' },
    ]
  },
  {
    id: 'spa', label: 'Spa & Wellness', icon: <MdSelfImprovement size={22} />,
    color: '#8FAF8A', bgColor: 'rgba(143,175,138,0.06)',
    headline: 'Immersive body therapies for deep relaxation',
    description: 'Escape the everyday. Our therapeutic spa treatments are designed to release tension, restore vitality and leave you feeling completely renewed.',
    services: [
      { name: 'Balinese Massage', desc: 'Traditional techniques combining acupressure and aromatherapy', icon: <GiLotus size={20} />, duration: '60–90 min' },
      { name: 'Swedish Massage', desc: 'Classic full-body massage for total stress relief', icon: <FaSpa size={20} />, duration: '60–90 min' },
      { name: 'Deep Tissue Massage', desc: 'Targets deep muscle knots and chronic tension', icon: <GiBodyHeight size={20} />, duration: '60–90 min' },
      { name: 'Aromatherapy Massage', desc: 'Essential oil infused massage for emotional balance', icon: <GiFlowerPot size={20} />, duration: '60–90 min' },
      { name: 'Body Polishing', desc: 'Full-body exfoliation for silky smooth, glowing skin', icon: <FaLeaf size={20} />, duration: '60 min' },
      { name: 'Head Massage', desc: 'Scalp and temple massage to release tension', icon: <MdSelfImprovement size={20} />, duration: '30–45 min' },
      { name: 'Foot Reflexology', desc: 'Therapeutic pressure points to restore energy balance', icon: <FaWater size={20} />, duration: '45–60 min' },
    ]
  },
  {
    id: 'couple', label: 'Couple Experiences', icon: <GiHeartWings size={22} />,
    color: '#B8860B', bgColor: 'rgba(184,134,11,0.06)',
    headline: 'Shared wellness journeys for couples',
    description: 'Our exclusive couple suites are designed for intimacy, relaxation and connection. Choose from our curated packages for a truly unforgettable shared experience.',
    services: [
      { name: 'Couple Spa Package', desc: 'Side-by-side massages in our private couple suite', icon: <GiHeartWings size={20} />, duration: '90–120 min' },
      { name: 'Relaxation Session', desc: 'Curated relaxation with aromatherapy and herbal teas', icon: <GiLotus size={20} />, duration: '60–90 min' },
      { name: 'Anniversary Package', desc: 'Romantic rose petal setup, wine and spa for two', icon: <FaStar size={20} />, duration: '120 min' },
      { name: 'Honeymoon Special', desc: 'Premium spa journey for newlywed couples', icon: <GiLinkedRings size={20} />, duration: '150 min' },
      { name: 'Occasion Packages', desc: 'Birthday, milestone or celebration wellness packages', icon: <FaSpa size={20} />, duration: 'Custom' },
    ]
  },
]

export default function ServicesPage() {
  const [activeTab, setActiveTab] = useState('hair')
  const navigate = useNavigate()
  const active = categories.find(c => c.id === activeTab)

  return (
    <PageTransition>
      <SEOMeta
        title="Services – Serenity Luxe Salon & Spa | Hair, Beauty, Spa, Couple"
        description="Explore our complete menu of hair services, beauty treatments, spa massages and couple wellness packages at Serenity Luxe in Pimple Nilakh, Pune."
        keywords="hair salon pimple nilakh, facial pune, spa massage pune, couple spa package, keratin treatment baner"
      />

      <PageHero
        tag="Full Service Menu"
        title="Our Services"
        subtitle="From expert hair care to transformative spa rituals — every service is crafted with precision, care and a touch of luxury."
      />

      {/* Category Tabs */}
      <section style={{ background: '#FEFAF4', padding: '3.5rem 0 0' }}>
        <div className="container-luxe">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center', marginBottom: '3rem' }}>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '0.5rem',
                  padding: '0.75rem 1.5rem', borderRadius: '9999px',
                  fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', fontWeight: 500,
                  cursor: 'pointer', transition: 'all 0.25s ease',
                  background: activeTab === cat.id ? '#C9A96E' : 'white',
                  color: activeTab === cat.id ? '#FEFAF4' : '#9C8B7A',
                  border: activeTab === cat.id ? 'none' : '1.5px solid #E8DCCF',
                  boxShadow: activeTab === cat.id ? '0 4px 20px rgba(201,169,110,0.25)' : 'none',
                }}
              >
                {cat.icon} {cat.label}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
            >
              {/* Category header */}
              <div style={{
                background: active.bgColor, borderRadius: '1.5rem',
                padding: '2.5rem', marginBottom: '2.5rem',
                border: `1px solid ${active.color}25`,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem', marginBottom: '0.875rem' }}>
                  <div style={{ width: '3rem', height: '3rem', borderRadius: '0.875rem', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', color: active.color, boxShadow: '0 2px 12px rgba(60,50,40,0.08)' }}>
                    {active.icon}
                  </div>
                  <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '2rem', fontWeight: 400, color: '#3D3530', margin: 0 }}>{active.label}</h2>
                </div>
                <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.2rem', color: '#3D3530', fontStyle: 'italic', marginBottom: '0.5rem' }}>{active.headline}</p>
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.9rem', color: '#9C8B7A', lineHeight: '1.7', maxWidth: '42rem', margin: 0 }}>{active.description}</p>
              </div>

              {/* Service Cards */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem', paddingBottom: '4rem' }}>
                {active.services.map((svc, i) => (
                  <motion.div
                    key={svc.name}
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.07, duration: 0.45 }}
                    style={{ background: 'white', borderRadius: '1.25rem', padding: '1.5rem', border: '1px solid rgba(232,220,207,0.6)', transition: 'all 0.3s ease', position: 'relative', overflow: 'hidden' }}
                    whileHover={{ y: -5, boxShadow: '0 10px 35px rgba(60,50,40,0.12)', borderColor: `${active.color}50` }}
                  >
                    <div style={{ position: 'absolute', top: 0, right: 0, width: '5rem', height: '5rem', background: `linear-gradient(to bottom-left, ${active.color}08, transparent)`, borderBottomLeftRadius: '100%' }} />
                    <div style={{ width: '2.75rem', height: '2.75rem', borderRadius: '0.75rem', background: '#F5EFE6', display: 'flex', alignItems: 'center', justifyContent: 'center', color: active.color, marginBottom: '1rem' }}>
                      {svc.icon}
                    </div>
                    <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.2rem', fontWeight: 500, color: '#3D3530', marginBottom: '0.5rem' }}>{svc.name}</h3>
                    <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.85rem', color: '#9C8B7A', lineHeight: '1.65', marginBottom: '1rem' }}>{svc.desc}</p>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', background: '#F5EFE6', color: '#9C8B7A', fontFamily: 'Inter, sans-serif', fontSize: '0.75rem', padding: '0.25rem 0.625rem', borderRadius: '9999px' }}>
                      ⏱ {svc.duration}
                    </span>
                    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '2px', background: `linear-gradient(to right, transparent, ${active.color}60, transparent)`, opacity: 0, transition: 'opacity 0.3s' }} className="card-bottom-line" />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Book CTA */}
      <section style={{ background: '#F5EFE6', padding: '4rem 0' }}>
        <div className="container-luxe" style={{ textAlign: 'center' }}>
          <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '2.25rem', fontWeight: 300, color: '#3D3530', marginBottom: '1rem' }}>
            Ready to experience this service?
          </h3>
          <p className="subtext" style={{ maxWidth: '30rem', margin: '0 auto 2rem' }}>
            Book your appointment today and let our specialists take care of you.
          </p>
          <button onClick={() => navigate('/contact')} className="btn-primary">
            <FiCalendar size={16} /> Book Appointment <FiArrowRight size={15} />
          </button>
        </div>
      </section>
    </PageTransition>
  )
}
