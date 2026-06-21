import { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { FiUser, FiPhone, FiCalendar, FiMessageSquare, FiCheckCircle } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import { MdSpa } from 'react-icons/md'

const services = [
  'Haircut & Styling',
  'Hair Spa',
  'Hair Coloring',
  'Keratin Treatment',
  'Hair Smoothening',
  'Facial',
  'Cleanup',
  'Manicure',
  'Pedicure',
  'Waxing & Threading',
  'Balinese Massage',
  'Swedish Massage',
  'Deep Tissue Massage',
  'Aromatherapy Massage',
  'Body Polishing',
  'Head Massage',
  'Foot Reflexology',
  'Couple Spa Package',
  'Relaxation Session',
  'Special Occasion Package',
]

export default function Appointment() {
  const [submitted, setSubmitted] = useState(false)
  const { register, handleSubmit, formState: { errors }, reset } = useForm()

  const onSubmit = (data) => {
    const whatsappMsg = encodeURIComponent(
      `Hi Serenity Luxe! I'd like to book an appointment.\n\nName: ${data.name}\nPhone: ${data.phone}\nService: ${data.service}\nDate: ${data.date}\nMessage: ${data.message || 'N/A'}`
    )
    setSubmitted(true)
    setTimeout(() => {
      window.open(`https://wa.me/918390700050?text=${whatsappMsg}`, '_blank')
    }, 500)
    setTimeout(() => {
      setSubmitted(false)
      reset()
    }, 4000)
  }

  return (
    <section id="appointment" className="section-pad bg-ivory relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-champagne/5 via-ivory to-sage/5 pointer-events-none" />

      <div className="container-luxe relative">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="text-center mb-12"
          >
            <p className="gold-label mb-3">Reserve Your Ritual</p>
            <h2 className="heading-section mb-4">Book an Appointment</h2>
            <div className="gold-divider mb-6" />
            <p className="subtext max-w-lg mx-auto">
              Begin your wellness journey today. Fill in your details below and we
              will confirm your appointment via WhatsApp or call.
            </p>
          </motion.div>

          {/* Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="bg-white rounded-3xl shadow-luxury border border-beige/50 overflow-hidden"
          >
            {/* Card top accent */}
            <div className="h-1 bg-gradient-to-r from-champagne/60 via-champagne to-champagne/60" />

            <div className="p-8 sm:p-10">
              {submitted ? (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-16 h-16 rounded-full bg-champagne/15 flex items-center justify-center mx-auto mb-5">
                    <FiCheckCircle size={32} className="text-champagne" />
                  </div>
                  <h3 className="heading-card mb-3 text-charcoal">Booking Request Sent!</h3>
                  <p className="subtext">
                    We're redirecting you to WhatsApp to complete your booking.
                    Our team will confirm your appointment shortly.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                  {/* Name */}
                  <div>
                    <label className="block font-body text-xs font-medium text-taupe uppercase tracking-wider mb-2">
                      Your Name *
                    </label>
                    <div className="relative">
                      <FiUser size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-taupe" />
                      <input
                        {...register('name', { required: 'Name is required' })}
                        type="text"
                        placeholder="e.g. Priya Sharma"
                        className={`input-luxe pl-11 ${errors.name ? 'border-red-300 focus:ring-red-200' : ''}`}
                      />
                    </div>
                    {errors.name && <p className="mt-1.5 text-xs text-red-500 font-body">{errors.name.message}</p>}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block font-body text-xs font-medium text-taupe uppercase tracking-wider mb-2">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <FiPhone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-taupe" />
                      <input
                        {...register('phone', {
                          required: 'Phone number is required',
                          pattern: { value: /^[6-9]\d{9}$/, message: 'Enter a valid 10-digit Indian mobile number' }
                        })}
                        type="tel"
                        placeholder="e.g. 98765 43210"
                        className={`input-luxe pl-11 ${errors.phone ? 'border-red-300' : ''}`}
                      />
                    </div>
                    {errors.phone && <p className="mt-1.5 text-xs text-red-500 font-body">{errors.phone.message}</p>}
                  </div>

                  {/* Service */}
                  <div>
                    <label className="block font-body text-xs font-medium text-taupe uppercase tracking-wider mb-2">
                      Preferred Service *
                    </label>
                    <div className="relative">
                      <MdSpa size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-taupe pointer-events-none" />
                      <select
                        {...register('service', { required: 'Please select a service' })}
                        className={`input-luxe pl-11 appearance-none cursor-pointer ${errors.service ? 'border-red-300' : ''}`}
                        defaultValue=""
                      >
                        <option value="" disabled>Select a service...</option>
                        {services.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                    {errors.service && <p className="mt-1.5 text-xs text-red-500 font-body">{errors.service.message}</p>}
                  </div>

                  {/* Date */}
                  <div>
                    <label className="block font-body text-xs font-medium text-taupe uppercase tracking-wider mb-2">
                      Preferred Date *
                    </label>
                    <div className="relative">
                      <FiCalendar size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-taupe pointer-events-none" />
                      <input
                        {...register('date', { required: 'Please select a date' })}
                        type="date"
                        min={new Date().toISOString().split('T')[0]}
                        className={`input-luxe pl-11 ${errors.date ? 'border-red-300' : ''}`}
                      />
                    </div>
                    {errors.date && <p className="mt-1.5 text-xs text-red-500 font-body">{errors.date.message}</p>}
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block font-body text-xs font-medium text-taupe uppercase tracking-wider mb-2">
                      Message (Optional)
                    </label>
                    <div className="relative">
                      <FiMessageSquare size={16} className="absolute left-4 top-3.5 text-taupe" />
                      <textarea
                        {...register('message')}
                        rows={3}
                        placeholder="Any special requests or preferences..."
                        className="input-luxe pl-11 resize-none"
                      />
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <button
                      type="submit"
                      className="btn-primary flex-1 justify-center"
                    >
                      <FiCalendar size={16} />
                      Book Appointment
                    </button>
                    <a
                      href="tel:+918390700050"
                      className="btn-outline flex-1 justify-center"
                    >
                      <FiPhone size={16} />
                      Call Now
                    </a>
                    <a
                      href="https://wa.me/918390700050"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#25D366] text-white text-sm font-body font-medium transition-all duration-300 hover:opacity-90"
                    >
                      <FaWhatsapp size={16} />
                      WhatsApp
                    </a>
                  </div>
                </form>
              )}
            </div>
          </motion.div>

          {/* Info note */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-center mt-6 font-body text-xs text-taupe"
          >
            We typically confirm appointments within 2 hours during business hours (10am – 8pm)
          </motion.p>
        </div>
      </div>
    </section>
  )
}
