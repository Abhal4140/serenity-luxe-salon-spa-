import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiPhone, FiMapPin, FiInstagram } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import { SiGooglemaps } from 'react-icons/si'

const quickLinks = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'About Us', path: '/about' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Testimonials', path: '/testimonials' },
  { label: 'Book Appointment', path: '/contact' },
  { label: 'Contact', path: '/contact' },
]

const serviceLinks = [
  { label: 'Hair Services', path: '/services' },
  { label: 'Facials & Cleanup', path: '/services' },
  { label: 'Manicure & Pedicure', path: '/services' },
  { label: 'Waxing & Threading', path: '/services' },
  { label: 'Swedish Massage', path: '/services' },
  { label: 'Balinese Massage', path: '/services' },
  { label: 'Aromatherapy', path: '/services' },
  { label: 'Couple Spa', path: '/services' },
]

export default function Footer() {
  const navigate = useNavigate()

  return (
    <footer style={{ background: '#3D3530', color: 'rgba(254,250,244,0.8)' }}>
      {/* Top CTA Banner */}
      <div style={{ background: 'linear-gradient(135deg, rgba(201,169,110,0.92), #C9A96E, rgba(184,134,11,0.85))', padding: '2rem 0' }}>
        <div className="container-luxe" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1.25rem' }}>
          <div>
            <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.5rem', fontWeight: 500, color: '#FEFAF4', marginBottom: '0.25rem' }}>
              Ready for Your Luxury Experience?
            </h3>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', color: 'rgba(254,250,244,0.8)' }}>
              Book today and rejuvenate your mind, body and spirit.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button
              onClick={() => navigate('/contact')}
              style={{ padding: '0.75rem 1.5rem', borderRadius: '9999px', background: '#FEFAF4', color: '#C9A96E', fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', fontWeight: 500, border: 'none', cursor: 'pointer', transition: 'background 0.2s' }}
            >
              Book Now
            </button>
            <a href="tel:+918390700050"
              style={{ padding: '0.75rem 1.5rem', borderRadius: '9999px', border: '1px solid rgba(254,250,244,0.5)', color: '#FEFAF4', fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', fontWeight: 500, textDecoration: 'none', transition: 'background 0.2s' }}>
              Call Us
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="container-luxe" style={{ padding: '3.5rem 1.25rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2.5rem' }}>

          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '50%', background: 'rgba(201,169,110,0.2)', border: '1px solid rgba(201,169,110,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ color: '#C9A96E', fontFamily: 'Cormorant Garamond, serif', fontSize: '1.1rem', fontWeight: 600 }}>S</span>
              </div>
              <div>
                <span style={{ display: 'block', fontFamily: 'Cormorant Garamond, serif', fontSize: '1.2rem', color: '#FEFAF4', fontWeight: 500 }}>Serenity Luxe</span>
                <span style={{ display: 'block', fontSize: '0.6rem', fontFamily: 'Inter, sans-serif', textTransform: 'uppercase', letterSpacing: '0.2em', color: '#C9A96E' }}>Salon & Spa</span>
              </div>
            </div>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', color: 'rgba(254,250,244,0.55)', lineHeight: '1.7', marginBottom: '1.25rem' }}>
              A luxury wellness sanctuary where beauty meets tranquility. Every experience is crafted for your rejuvenation.
            </p>
            {/* Social icons */}
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              {[
                { href: 'https://instagram.com', icon: <FiInstagram size={16} />, label: 'Instagram' },
                { href: 'https://wa.me/918390700050', icon: <FaWhatsapp size={16} />, label: 'WhatsApp' },
                { href: 'https://maps.google.com/?q=Serenity+Luxe+Salon+Spa+Pimple+Nilakh+Pune', icon: <SiGooglemaps size={16} />, label: 'Google Maps' },
                { href: 'tel:+918390700050', icon: <FiPhone size={16} />, label: 'Call' },
              ].map(({ href, icon, label }) => (
                <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer" aria-label={label}
                  style={{ width: '2.25rem', height: '2.25rem', borderRadius: '50%', background: 'rgba(254,250,244,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FEFAF4', textDecoration: 'none', transition: 'background 0.2s' }}>
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.1rem', fontWeight: 500, color: '#FEFAF4', marginBottom: '1.25rem' }}>Quick Links</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.path}
                    style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', color: 'rgba(254,250,244,0.55)', textDecoration: 'none', transition: 'color 0.2s' }}
                    onMouseEnter={e => e.target.style.color = '#C9A96E'}
                    onMouseLeave={e => e.target.style.color = 'rgba(254,250,244,0.55)'}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.1rem', fontWeight: 500, color: '#FEFAF4', marginBottom: '1.25rem' }}>Our Services</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.path}
                    style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', color: 'rgba(254,250,244,0.55)', textDecoration: 'none', transition: 'color 0.2s' }}
                    onMouseEnter={e => e.target.style.color = '#C9A96E'}
                    onMouseLeave={e => e.target.style.color = 'rgba(254,250,244,0.55)'}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.1rem', fontWeight: 500, color: '#FEFAF4', marginBottom: '1.25rem' }}>Contact</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <FiMapPin style={{ color: '#C9A96E', flexShrink: 0, marginTop: '0.125rem' }} size={15} />
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', color: 'rgba(254,250,244,0.55)', lineHeight: '1.6', margin: 0 }}>
                  112, New DP Road, Sai Crystal Shopping Complex, Pimple Nilakh, Pimpri-Chinchwad 411027
                </p>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <FiPhone style={{ color: '#C9A96E', flexShrink: 0 }} size={15} />
                <a href="tel:+918390700050" style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', color: 'rgba(254,250,244,0.55)', textDecoration: 'none' }}>
                  +91 83907 00050
                </a>
              </div>
            </div>
            {/* Business Hours */}
            <div style={{ marginTop: '1.25rem', padding: '1rem', borderRadius: '0.75rem', background: 'rgba(254,250,244,0.05)', border: '1px solid rgba(254,250,244,0.08)' }}>
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.7rem', fontWeight: 500, color: '#C9A96E', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '0.5rem' }}>Hours</p>
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.8rem', color: 'rgba(254,250,244,0.5)', margin: '0 0 0.25rem' }}>Mon–Sat: 10am – 8pm</p>
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.8rem', color: 'rgba(254,250,244,0.5)', margin: 0 }}>Sunday: 10am – 6pm</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div style={{ borderTop: '1px solid rgba(254,250,244,0.08)' }}>
        <div className="container-luxe" style={{ padding: '1.25rem', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.75rem', color: 'rgba(254,250,244,0.35)', margin: 0 }}>
            © {new Date().getFullYear()} Serenity Luxe Salon and Spa. All rights reserved.
          </p>
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.75rem', color: 'rgba(254,250,244,0.25)', margin: 0 }}>
            Pimple Nilakh · Baner · Wakad · Aundh · Pune
          </p>
        </div>
      </div>
    </footer>
  )
}
