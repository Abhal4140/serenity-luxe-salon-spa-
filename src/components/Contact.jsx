import { motion } from 'framer-motion'
import { FiMapPin, FiPhone, FiClock } from 'react-icons/fi'
import { FaWhatsapp, FaInstagram } from 'react-icons/fa'
import { SiGooglemaps } from 'react-icons/si'

export default function Contact() {
  return (
    <section id="contact" className="section-pad bg-section-alt">
      <div className="container-luxe">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="gold-label mb-3">Find Us</p>
          <h2 className="heading-section mb-4">Visit Serenity Luxe</h2>
          <div className="gold-divider mb-6" />
          <p className="subtext max-w-xl mx-auto">
            Conveniently located in Pimple Nilakh, Pimpri-Chinchwad.
            Walk in or book ahead for the best experience.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10">
          {/* Left — Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 flex flex-col gap-5"
          >
            {/* Address Card */}
            <div className="bg-white rounded-2xl p-6 border border-beige/60 shadow-card">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-cream flex items-center justify-center flex-shrink-0">
                  <FiMapPin className="text-champagne text-xl" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-medium text-charcoal mb-2">Our Location</h3>
                  <p className="font-body text-sm text-taupe leading-relaxed">
                    Sai Crystal Commercial Shopping Complex, 112,<br />
                    New DP Road, Above ICICI Bank,<br />
                    Brahmavrind Housing Society, Vishal Nagar,<br />
                    Pimple Nilakh, Pimpri-Chinchwad,<br />
                    Maharashtra 411027
                  </p>
                  <a
                    href="https://maps.google.com/?q=Serenity+Luxe+Salon+Spa+Pimple+Nilakh+Pune"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-3 text-champagne text-sm font-body font-medium hover:text-gold transition-colors"
                  >
                    <SiGooglemaps size={14} />
                    Get Directions
                  </a>
                </div>
              </div>
            </div>

            {/* Phone Card */}
            <div className="bg-white rounded-2xl p-6 border border-beige/60 shadow-card">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-cream flex items-center justify-center flex-shrink-0">
                  <FiPhone className="text-champagne text-xl" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-medium text-charcoal mb-2">Call or WhatsApp</h3>
                  <a
                    href="tel:+918390700050"
                    className="font-body text-lg font-medium text-charcoal hover:text-champagne transition-colors"
                  >
                    +91 83907 00050
                  </a>
                  <div className="flex gap-3 mt-3">
                    <a
                      href="tel:+918390700050"
                      className="btn-outline !px-4 !py-2 text-xs"
                    >
                      <FiPhone size={13} /> Call Now
                    </a>
                    <a
                      href="https://wa.me/918390700050"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#25D366] text-white text-xs font-body font-medium hover:opacity-90 transition-opacity"
                    >
                      <FaWhatsapp size={14} /> WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Hours Card */}
            <div className="bg-white rounded-2xl p-6 border border-beige/60 shadow-card">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-cream flex items-center justify-center flex-shrink-0">
                  <FiClock className="text-champagne text-xl" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-medium text-charcoal mb-2">Business Hours</h3>
                  <div className="space-y-1.5">
                    {[
                      { day: 'Monday – Saturday', hours: '10:00 AM – 8:00 PM' },
                      { day: 'Sunday', hours: '10:00 AM – 6:00 PM' },
                    ].map((item) => (
                      <div key={item.day} className="flex items-center justify-between gap-4">
                        <span className="font-body text-sm text-taupe">{item.day}</span>
                        <span className="font-body text-sm font-medium text-charcoal">{item.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Social Row */}
            <div className="flex gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 text-white text-sm font-body font-medium hover:opacity-90 transition-opacity"
              >
                <FaInstagram size={16} /> Instagram
              </a>
              <a
                href="https://maps.google.com/?q=Serenity+Luxe+Salon+Spa+Pimple+Nilakh+Pune"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-blue-500 text-white text-sm font-body font-medium hover:opacity-90 transition-opacity"
              >
                <SiGooglemaps size={16} /> Maps
              </a>
            </div>
          </motion.div>

          {/* Right — Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <div className="rounded-2xl overflow-hidden shadow-luxury border border-beige/50 h-full min-h-[400px]">
              <iframe
                title="Serenity Luxe Salon and Spa Location — Pimple Nilakh Pune"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3781.1609854527064!2d73.78200547499906!3d18.582977782505764!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2b9e760d5753b%3A0x5f3cd3a79aeae900!2sPimple%20Nilakh%2C%20Pimpri-Chinchwad%2C%20Maharashtra%20411027!5e0!3m2!1sen!2sin!4v1718900000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '420px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
