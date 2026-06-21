import { useState, useEffect } from 'react'
import { NavLink, useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMenu, FiX, FiPhone, FiCalendar } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'About', path: '/about' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Testimonials', path: '/testimonials' },
  { label: 'Contact', path: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  // Reset scroll on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    setMobileOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const isHome = location.pathname === '/'

  const navStyle = {
    position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
    transition: 'all 0.4s ease',
    background: scrolled
      ? 'rgba(254,250,244,0.94)'
      : isHome ? 'transparent' : 'rgba(254,250,244,0.94)',
    backdropFilter: (scrolled || !isHome) ? 'blur(14px)' : 'none',
    boxShadow: (scrolled || !isHome) ? '0 2px 30px rgba(160,120,85,0.09)' : 'none',
    borderBottom: (scrolled || !isHome) ? '1px solid rgba(232,220,207,0.45)' : 'none',
  }

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
        style={navStyle}
      >
        <div className="container-luxe">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '5rem' }}>

            {/* Logo */}
            <button
              onClick={() => navigate('/')}
              style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'none', border: 'none', cursor: 'pointer' }}
            >
              <div style={{
                width: '2.25rem', height: '2.25rem', borderRadius: '50%',
                background: 'rgba(201,169,110,0.12)', border: '1px solid rgba(201,169,110,0.35)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>
                <span style={{ color: '#C9A96E', fontSize: '1.1rem', fontFamily: 'Cormorant Garamond, serif', fontWeight: 600 }}>S</span>
              </div>
              <div style={{ textAlign: 'left' }}>
                <span style={{ display: 'block', fontFamily: 'Cormorant Garamond, serif', fontSize: '1.2rem', fontWeight: 500, color: '#3D3530', letterSpacing: '0.02em' }}>
                  Serenity Luxe
                </span>
                <span style={{ display: 'block', fontSize: '0.6rem', fontFamily: 'Inter, sans-serif', textTransform: 'uppercase', letterSpacing: '0.2em', color: '#C9A96E' }}>
                  Salon & Spa
                </span>
              </div>
            </button>

            {/* Desktop Nav Links */}
            <nav className="nav-desktop" style={{ display: 'none' }}>
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === '/'}
                  style={({ isActive }) => ({
                    position: 'relative',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '0.875rem',
                    letterSpacing: '0.03em',
                    color: isActive ? '#C9A96E' : '#3D3530',
                    textDecoration: 'none',
                    padding: '0.25rem 0',
                    transition: 'color 0.25s ease',
                    fontWeight: isActive ? 500 : 400,
                  })}
                  className="nav-link-hover"
                >
                  {({ isActive }) => (
                    <>
                      {link.label}
                      {isActive && (
                        <motion.div
                          layoutId="navUnderline"
                          style={{
                            position: 'absolute', bottom: 0, left: 0, right: 0,
                            height: '1.5px', background: '#C9A96E',
                          }}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* Desktop CTAs */}
            <div className="nav-cta-group" style={{ display: 'none' }}>
              <a href="tel:+918390700050" className="btn-ghost" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem', gap: '0.4rem' }}>
                <FiPhone size={14} /> Call
              </a>
              <button
                onClick={() => navigate('/contact')}
                className="btn-primary"
                style={{ padding: '0.625rem 1.25rem', fontSize: '0.8rem', gap: '0.4rem' }}
              >
                <FiCalendar size={14} /> Book Now
              </button>
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="nav-mobile-toggle"
              aria-label="Toggle menu"
              style={{
                width: '2.5rem', height: '2.5rem', borderRadius: '50%',
                border: '1.5px solid #E8DCCF', background: 'transparent',
                cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'border-color 0.2s',
              }}
            >
              {mobileOpen
                ? <FiX size={19} color="#3D3530" />
                : <FiMenu size={19} color="#3D3530" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              style={{ position: 'fixed', inset: 0, zIndex: 40, background: 'rgba(61,53,48,0.25)', backdropFilter: 'blur(4px)' }}
            />
            <motion.div
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              style={{
                position: 'fixed', top: 0, right: 0, bottom: 0, zIndex: 50,
                width: '18rem', background: 'white',
                boxShadow: '-4px 0 40px rgba(60,50,40,0.15)',
                display: 'flex', flexDirection: 'column',
              }}
            >
              {/* Drawer Header */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 1.5rem', height: '5rem', borderBottom: '1px solid #E8DCCF' }}>
                <div>
                  <span style={{ display: 'block', fontFamily: 'Cormorant Garamond, serif', fontSize: '1.1rem', color: '#3D3530', fontWeight: 500 }}>Serenity Luxe</span>
                  <span style={{ display: 'block', fontSize: '0.6rem', fontFamily: 'Inter, sans-serif', textTransform: 'uppercase', letterSpacing: '0.2em', color: '#C9A96E' }}>Salon & Spa</span>
                </div>
                <button onClick={() => setMobileOpen(false)} style={{ width: '2rem', height: '2rem', borderRadius: '50%', border: '1px solid #E8DCCF', background: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <FiX size={15} color="#3D3530" />
                </button>
              </div>

              {/* Drawer Links */}
              <nav style={{ flex: 1, padding: '2rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                  >
                    <NavLink
                      to={link.path}
                      end={link.path === '/'}
                      style={({ isActive }) => ({
                        display: 'block',
                        padding: '0.75rem 1rem',
                        borderRadius: '0.75rem',
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '0.9rem',
                        textDecoration: 'none',
                        color: isActive ? '#C9A96E' : '#3D3530',
                        background: isActive ? 'rgba(201,169,110,0.08)' : 'transparent',
                        fontWeight: isActive ? 500 : 400,
                        transition: 'all 0.2s ease',
                      })}
                    >
                      {link.label}
                    </NavLink>
                  </motion.div>
                ))}
              </nav>

              {/* Drawer Footer CTAs */}
              <div style={{ padding: '0 1.5rem 2rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <button onClick={() => navigate('/contact')} className="btn-primary" style={{ width: '100%', justifyContent: 'center', gap: '0.5rem' }}>
                  <FiCalendar size={15} /> Book Appointment
                </button>
                <a href="tel:+918390700050" className="btn-outline" style={{ width: '100%', justifyContent: 'center', gap: '0.5rem' }}>
                  <FiPhone size={15} /> Call Now
                </a>
                <a
                  href="https://wa.me/918390700050"
                  target="_blank" rel="noopener noreferrer"
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', padding: '0.875rem', borderRadius: '9999px', background: '#25D366', color: 'white', fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', fontWeight: 500, textDecoration: 'none' }}
                >
                  <FaWhatsapp size={16} /> WhatsApp
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <style>{`
        @media (min-width: 1024px) {
          .nav-desktop { display: flex !important; align-items: center; gap: 2rem; }
          .nav-cta-group { display: flex !important; align-items: center; gap: 0.75rem; }
          .nav-mobile-toggle { display: none !important; }
        }
        .nav-cta-group { display: none; }
        .nav-mobile-toggle { display: flex; }
        .nav-link-hover:hover { color: #C9A96E !important; }
      `}</style>
    </>
  )
}
