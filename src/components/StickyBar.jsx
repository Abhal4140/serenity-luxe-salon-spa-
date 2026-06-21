import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { FiPhone, FiCalendar } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'

export default function StickyBar() {
  const [visible, setVisible] = useState(false)
  const [whatsappPulse, setWhatsappPulse] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const t = setTimeout(() => setWhatsappPulse(false), 5000)
    return () => clearTimeout(t)
  }, [])

  return (
    <>
      {/* Floating WhatsApp button — desktop + mobile, visible after scroll */}
      <AnimatePresence>
        {visible && (
          <motion.a
            href="https://wa.me/918390700050?text=Hi%2C%20I%27d%20like%20to%20book%20an%20appointment%20at%20Serenity%20Luxe!"
            target="_blank" rel="noopener noreferrer"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            aria-label="Chat on WhatsApp"
            style={{
              position: 'fixed', right: '1.25rem', bottom: '7rem', zIndex: 40,
              width: '3.5rem', height: '3.5rem', borderRadius: '50%',
              background: '#25D366', display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 20px rgba(37,211,102,0.4)', textDecoration: 'none',
              transition: 'transform 0.2s',
            }}
            className="whatsapp-float-btn"
          >
            <FaWhatsapp size={26} color="white" />
            {whatsappPulse && (
              <span style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: '#25D366', animation: 'ping 1.5s cubic-bezier(0,0,0.2,1) infinite', opacity: 0.6 }} />
            )}
          </motion.a>
        )}
      </AnimatePresence>

      {/* Mobile Bottom Action Bar */}
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="mobile-sticky-bar"
            style={{
              position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 40,
              display: 'none',
            }}
          >
            <div style={{ display: 'flex', background: 'white', borderTop: '1px solid #E8DCCF', boxShadow: '0 -4px 20px rgba(60,50,40,0.1)' }}>
              <a href="https://wa.me/918390700050" target="_blank" rel="noopener noreferrer"
                style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.25rem', padding: '0.875rem', background: '#25D366', color: 'white', textDecoration: 'none' }}>
                <FaWhatsapp size={18} />
                <span style={{ fontSize: '0.625rem', fontFamily: 'Inter, sans-serif', fontWeight: 500 }}>WhatsApp</span>
              </a>
              <a href="tel:+918390700050"
                style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.25rem', padding: '0.875rem', borderLeft: '1px solid #E8DCCF', borderRight: '1px solid #E8DCCF', background: '#FEFAF4', textDecoration: 'none' }}>
                <FiPhone size={18} color="#C9A96E" />
                <span style={{ fontSize: '0.625rem', fontFamily: 'Inter, sans-serif', fontWeight: 500, color: '#9C8B7A' }}>Call Now</span>
              </a>
              <button onClick={() => navigate('/contact')}
                style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.25rem', padding: '0.875rem', background: '#C9A96E', color: 'white', border: 'none', cursor: 'pointer' }}>
                <FiCalendar size={18} />
                <span style={{ fontSize: '0.625rem', fontFamily: 'Inter, sans-serif', fontWeight: 500 }}>Book Now</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 639px) {
          .mobile-sticky-bar { display: block !important; }
          .whatsapp-float-btn { bottom: 5.5rem !important; }
        }
        @media (min-width: 640px) {
          .whatsapp-float-btn { bottom: 2rem !important; }
        }
        @keyframes ping {
          75%, 100% { transform: scale(2); opacity: 0; }
        }
      `}</style>
    </>
  )
}
