import { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { FiUser, FiPhone, FiCalendar, FiMessageSquare, FiCheckCircle, FiMapPin, FiClock } from 'react-icons/fi'
import { FaWhatsapp, FaInstagram } from 'react-icons/fa'
import { SiGooglemaps } from 'react-icons/si'
import { MdSpa } from 'react-icons/md'
import SEOMeta from '../components/SEOMeta'
import PageTransition from '../components/PageTransition'
import PageHero from '../components/PageHero'

const services = [
  'Haircut & Styling', 'Hair Spa', 'Hair Coloring', 'Keratin Treatment', 'Hair Smoothening',
  'Facial', 'Cleanup', 'Manicure', 'Pedicure', 'Waxing & Threading',
  'Balinese Massage', 'Swedish Massage', 'Deep Tissue Massage', 'Aromatherapy Massage',
  'Body Polishing', 'Head Massage', 'Foot Reflexology',
  'Couple Spa Package', 'Relaxation Session', 'Anniversary Package', 'Special Occasion Package',
]

const contactInfo = [
  {
    icon: <FiMapPin size={22} />,
    title: 'Our Location',
    content: 'Sai Crystal Commercial Shopping Complex, 112, New DP Road, Above ICICI Bank, Brahmavrind Housing Society, Vishal Nagar, Pimple Nilakh, Pimpri-Chinchwad, Maharashtra 411027',
    link: { label: 'Get Directions', href: 'https://maps.google.com/?q=Serenity+Luxe+Salon+Spa+Pimple+Nilakh+Pune' },
  },
  {
    icon: <FiPhone size={22} />,
    title: 'Phone & WhatsApp',
    content: '+91 83907 00050',
    links: [
      { label: 'Call Now', href: 'tel:+918390700050', style: 'outline' },
      { label: 'WhatsApp', href: 'https://wa.me/918390700050', style: 'whatsapp' },
    ],
  },
  {
    icon: <FiClock size={22} />,
    title: 'Business Hours',
    hours: [
      { day: 'Monday – Saturday', time: '10:00 AM – 8:00 PM' },
      { day: 'Sunday', time: '10:00 AM – 6:00 PM' },
    ],
  },
]

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const { register, handleSubmit, formState: { errors }, reset } = useForm()

  const onSubmit = (data) => {
    const msg = encodeURIComponent(
      `Hi Serenity Luxe! I'd like to book an appointment.\n\nName: ${data.name}\nPhone: ${data.phone}\nService: ${data.service}\nDate: ${data.date}\nMessage: ${data.message || 'N/A'}`
    )
    setSubmitted(true)
    setTimeout(() => window.open(`https://wa.me/918390700050?text=${msg}`, '_blank'), 400)
    setTimeout(() => { setSubmitted(false); reset() }, 4500)
  }

  const inputStyle = (hasError) => ({
    width: '100%', padding: '0.875rem 1rem 0.875rem 2.75rem',
    background: '#FEFAF4', border: `1.5px solid ${hasError ? '#FCA5A5' : '#E8DCCF'}`,
    borderRadius: '0.875rem', fontFamily: 'Inter, sans-serif', fontSize: '0.875rem',
    color: '#3D3530', outline: 'none', transition: 'border-color 0.2s, box-shadow 0.2s',
    boxSizing: 'border-box',
  })

  const iconStyle = { position: 'absolute', left: '0.875rem', top: '50%', transform: 'translateY(-50%)', color: '#9C8B7A', pointerEvents: 'none' }

  return (
    <PageTransition>
      <SEOMeta
        title="Contact & Book – Serenity Luxe Salon & Spa | Pimple Nilakh Pune"
        description="Book an appointment at Serenity Luxe Salon and Spa in Pimple Nilakh, Pune. Call +91 83907 00050 or WhatsApp us. Find us on Google Maps."
        keywords="book appointment spa pune, serenity luxe contact, salon pimple nilakh phone, spa near me pimpri chinchwad"
      />

      <PageHero
        tag="Reserve Your Ritual"
        title="Book an Appointment"
        subtitle="Begin your wellness journey today. Reach out via form, call or WhatsApp — we'll confirm your appointment within 2 hours."
      />

      {/* Contact + Form Layout */}
      <section style={{ background: '#FEFAF4', padding: '5rem 0' }}>
        <div className="container-luxe">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'start' }}>

            {/* Left: Info Cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {contactInfo.map((info, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.6 }}
                  style={{ background: 'white', borderRadius: '1.25rem', padding: '1.5rem', border: '1px solid rgba(232,220,207,0.6)', boxShadow: '0 2px 20px rgba(60,50,40,0.06)' }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                    <div style={{ width: '2.75rem', height: '2.75rem', borderRadius: '0.875rem', background: '#F5EFE6', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#C9A96E', flexShrink: 0 }}>
                      {info.icon}
                    </div>
                    <div style={{ flex: 1 }}>
                      <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.15rem', fontWeight: 500, color: '#3D3530', marginBottom: '0.5rem' }}>{info.title}</h3>
                      {info.content && <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', color: '#9C8B7A', lineHeight: '1.65', margin: 0 }}>{info.content}</p>}
                      {info.link && (
                        <a href={info.link.href} target="_blank" rel="noopener noreferrer"
                          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.375rem', marginTop: '0.75rem', color: '#C9A96E', fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', fontWeight: 500, textDecoration: 'none' }}>
                          <SiGooglemaps size={13} /> {info.link.label}
                        </a>
                      )}
                      {info.links && (
                        <div style={{ display: 'flex', gap: '0.625rem', marginTop: '0.75rem' }}>
                          {info.links.map((l) => (
                            l.style === 'whatsapp' ? (
                              <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer"
                                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.375rem', padding: '0.5rem 1rem', borderRadius: '9999px', background: '#25D366', color: 'white', fontFamily: 'Inter, sans-serif', fontSize: '0.8rem', fontWeight: 500, textDecoration: 'none' }}>
                                <FaWhatsapp size={14} /> {l.label}
                              </a>
                            ) : (
                              <a key={l.label} href={l.href}
                                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.375rem', padding: '0.5rem 1rem', borderRadius: '9999px', border: '1.5px solid #C9A96E', color: '#C9A96E', fontFamily: 'Inter, sans-serif', fontSize: '0.8rem', fontWeight: 500, textDecoration: 'none' }}>
                                <FiPhone size={13} /> {l.label}
                              </a>
                            )
                          ))}
                        </div>
                      )}
                      {info.hours && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.25rem' }}>
                          {info.hours.map((h) => (
                            <div key={h.day} style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
                              <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', color: '#9C8B7A' }}>{h.day}</span>
                              <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', fontWeight: 500, color: '#3D3530' }}>{h.time}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* Social Row */}
              <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.35, duration: 0.6 }}
                style={{ display: 'flex', gap: '0.75rem' }}>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
                  style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', padding: '0.875rem', borderRadius: '1rem', background: 'linear-gradient(135deg, #833ab4, #fd1d1d, #fcb045)', color: 'white', fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', fontWeight: 500, textDecoration: 'none' }}>
                  <FaInstagram size={16} /> Instagram
                </a>
                <a href="https://maps.google.com/?q=Serenity+Luxe+Salon+Spa+Pimple+Nilakh+Pune" target="_blank" rel="noopener noreferrer"
                  style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', padding: '0.875rem', borderRadius: '1rem', background: '#4285F4', color: 'white', fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', fontWeight: 500, textDecoration: 'none' }}>
                  <SiGooglemaps size={16} /> Google Maps
                </a>
              </motion.div>
            </div>

            {/* Right: Booking Form */}
            <motion.div
              initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}
            >
              <div style={{ background: 'white', borderRadius: '1.75rem', overflow: 'hidden', boxShadow: '0 4px 40px rgba(160,120,85,0.12)', border: '1px solid rgba(232,220,207,0.5)' }}>
                <div style={{ height: '4px', background: 'linear-gradient(to right, rgba(201,169,110,0.5), #C9A96E, rgba(201,169,110,0.5))' }} />
                <div style={{ padding: '2.5rem' }}>
                  <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.75rem', fontWeight: 400, color: '#3D3530', marginBottom: '0.5rem' }}>Reserve Your Appointment</h2>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', color: '#9C8B7A', marginBottom: '2rem', lineHeight: '1.6' }}>
                    Fill in your details and we'll confirm via WhatsApp or call within 2 hours.
                  </p>

                  {submitted ? (
                    <motion.div initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} style={{ textAlign: 'center', padding: '3rem 1.5rem' }}>
                      <div style={{ width: '4rem', height: '4rem', borderRadius: '50%', background: 'rgba(201,169,110,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem' }}>
                        <FiCheckCircle size={30} color="#C9A96E" />
                      </div>
                      <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.5rem', fontWeight: 500, color: '#3D3530', marginBottom: '0.75rem' }}>Booking Request Sent!</h3>
                      <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.9rem', color: '#9C8B7A', lineHeight: '1.65' }}>
                        Redirecting you to WhatsApp to complete your booking. Our team will confirm shortly.
                      </p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }} noValidate>
                      {/* Name */}
                      <div>
                        <label style={{ display: 'block', fontFamily: 'Inter, sans-serif', fontSize: '0.7rem', fontWeight: 600, color: '#9C8B7A', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '0.5rem' }}>Your Name *</label>
                        <div style={{ position: 'relative' }}>
                          <FiUser size={15} style={iconStyle} />
                          <input {...register('name', { required: 'Name is required' })} type="text" placeholder="e.g. Priya Sharma" style={inputStyle(errors.name)} />
                        </div>
                        {errors.name && <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.75rem', color: '#EF4444', marginTop: '0.375rem' }}>{errors.name.message}</p>}
                      </div>

                      {/* Phone */}
                      <div>
                        <label style={{ display: 'block', fontFamily: 'Inter, sans-serif', fontSize: '0.7rem', fontWeight: 600, color: '#9C8B7A', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '0.5rem' }}>Phone Number *</label>
                        <div style={{ position: 'relative' }}>
                          <FiPhone size={15} style={iconStyle} />
                          <input {...register('phone', { required: 'Phone number is required', pattern: { value: /^[6-9]\d{9}$/, message: 'Enter a valid 10-digit Indian mobile number' } })} type="tel" placeholder="e.g. 98765 43210" style={inputStyle(errors.phone)} />
                        </div>
                        {errors.phone && <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.75rem', color: '#EF4444', marginTop: '0.375rem' }}>{errors.phone.message}</p>}
                      </div>

                      {/* Service */}
                      <div>
                        <label style={{ display: 'block', fontFamily: 'Inter, sans-serif', fontSize: '0.7rem', fontWeight: 600, color: '#9C8B7A', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '0.5rem' }}>Preferred Service *</label>
                        <div style={{ position: 'relative' }}>
                          <MdSpa size={16} style={iconStyle} />
                          <select {...register('service', { required: 'Please select a service' })} defaultValue="" style={{ ...inputStyle(errors.service), appearance: 'none', cursor: 'pointer' }}>
                            <option value="" disabled>Select a service...</option>
                            {services.map(s => <option key={s} value={s}>{s}</option>)}
                          </select>
                        </div>
                        {errors.service && <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.75rem', color: '#EF4444', marginTop: '0.375rem' }}>{errors.service.message}</p>}
                      </div>

                      {/* Date */}
                      <div>
                        <label style={{ display: 'block', fontFamily: 'Inter, sans-serif', fontSize: '0.7rem', fontWeight: 600, color: '#9C8B7A', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '0.5rem' }}>Preferred Date *</label>
                        <div style={{ position: 'relative' }}>
                          <FiCalendar size={15} style={iconStyle} />
                          <input {...register('date', { required: 'Please select a date' })} type="date" min={new Date().toISOString().split('T')[0]} style={inputStyle(errors.date)} />
                        </div>
                        {errors.date && <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.75rem', color: '#EF4444', marginTop: '0.375rem' }}>{errors.date.message}</p>}
                      </div>

                      {/* Message */}
                      <div>
                        <label style={{ display: 'block', fontFamily: 'Inter, sans-serif', fontSize: '0.7rem', fontWeight: 600, color: '#9C8B7A', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '0.5rem' }}>Message (Optional)</label>
                        <div style={{ position: 'relative' }}>
                          <FiMessageSquare size={15} style={{ ...iconStyle, top: '1.125rem', transform: 'none' }} />
                          <textarea {...register('message')} rows={3} placeholder="Any special requests or preferences..." style={{ ...inputStyle(false), resize: 'none', paddingTop: '0.875rem' }} />
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', paddingTop: '0.5rem' }}>
                        <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                          <FiCalendar size={16} /> Book Appointment
                        </button>
                        <div style={{ display: 'flex', gap: '0.75rem' }}>
                          <a href="tel:+918390700050" className="btn-outline" style={{ flex: 1, justifyContent: 'center' }}>
                            <FiPhone size={15} /> Call Now
                          </a>
                          <a href="https://wa.me/918390700050" target="_blank" rel="noopener noreferrer"
                            style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', padding: '0.875rem', borderRadius: '9999px', background: '#25D366', color: 'white', fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', fontWeight: 500, textDecoration: 'none' }}>
                            <FaWhatsapp size={16} /> WhatsApp
                          </a>
                        </div>
                      </div>
                    </form>
                  )}
                </div>
              </div>
              <p style={{ textAlign: 'center', marginTop: '1rem', fontFamily: 'Inter, sans-serif', fontSize: '0.78rem', color: '#9C8B7A' }}>
                We confirm appointments within 2 hours (10am – 8pm, Mon–Sat)
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Google Maps */}
      <section style={{ background: '#F5EFE6', padding: '4rem 0 5rem' }}>
        <div className="container-luxe">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <p className="gold-label" style={{ marginBottom: '0.75rem' }}>Find Us</p>
            <h2 className="heading-section" style={{ marginBottom: '0.75rem' }}>Visit Serenity Luxe</h2>
            <div className="gold-divider" style={{ marginBottom: '1.25rem' }} />
            <p className="subtext" style={{ maxWidth: '30rem', margin: '0 auto' }}>
              Conveniently located in Pimple Nilakh, above ICICI Bank on New DP Road.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15 }}
            style={{ borderRadius: '1.5rem', overflow: 'hidden', boxShadow: '0 4px 40px rgba(160,120,85,0.12)', border: '1px solid rgba(232,220,207,0.5)' }}
          >
            <iframe
              title="Serenity Luxe Salon and Spa — Pimple Nilakh Pune Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3781.1609854527064!2d73.78200547499906!3d18.582977782505764!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2b9e760d5753b%3A0x5f3cd3a79aeae900!2sPimple%20Nilakh%2C%20Pimpri-Chinchwad%2C%20Maharashtra%20411027!5e0!3m2!1sen!2sin!4v1718900000000!5m2!1sen!2sin"
              width="100%" height="420" style={{ border: 0, display: 'block' }}
              allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </section>
    </PageTransition>
  )
}
