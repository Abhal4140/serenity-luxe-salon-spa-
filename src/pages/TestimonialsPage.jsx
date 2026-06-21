import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { FaStar, FaQuoteLeft } from 'react-icons/fa'
import { FiArrowRight } from 'react-icons/fi'
import SEOMeta from '../components/SEOMeta'
import PageTransition from '../components/PageTransition'
import PageHero from '../components/PageHero'

const allReviews = [
  { name: 'Priya Sharma', role: 'Pimple Nilakh', initials: 'PS', rating: 5, service: 'Balinese Massage', bgColor: '#C9A96E', text: 'Serenity Luxe is hands-down the best salon experience in Pune. The ambience is absolutely stunning and the therapists are incredibly skilled. My Balinese massage left me feeling completely rejuvenated!' },
  { name: 'Rahul & Neha Verma', role: 'Baner Residents', initials: 'RV', rating: 5, service: 'Couple Spa Package', bgColor: '#8FAF8A', text: 'We booked the couple spa package for our anniversary and it was truly magical. The private room, the aromas, the personalized attention — everything was flawless. Already planning our next visit!' },
  { name: 'Anita Kulkarni', role: 'Baner Resident', initials: 'AK', rating: 5, service: 'Premium Facial', bgColor: '#9C8B7A', text: 'The facial treatment here is unlike anything I\'ve experienced. The products used are premium and the results are visible instantly. The staff is warm, professional and attentive. Highly recommend!' },
  { name: 'Vikram Mehta', role: 'Wakad Professional', initials: 'VM', rating: 5, service: 'Deep Tissue Massage', bgColor: '#A07855', text: 'Best deep tissue massage I\'ve had. The therapist understood exactly where my stress points were and worked them perfectly. Clean, hygienic and very professional setup. Will definitely be back!' },
  { name: 'Sneha Patil', role: 'Pimple Nilakh', initials: 'SP', rating: 5, service: 'Keratin Treatment', bgColor: '#C9A96E', text: 'Finally a salon in the area that matches the quality you\'d expect from a luxury resort! The keratin treatment transformed my hair completely. The atmosphere is so calming and elegant.' },
  { name: 'Deepa & Arun Joshi', role: 'Aundh Residents', initials: 'DJ', rating: 5, service: 'Anniversary Package', bgColor: '#8FAF8A', text: 'Visited for our first wedding anniversary. The couple relaxation package was perfect — rose petals, herbal teas, personalized attention. Serenity Luxe really understands what luxury means!' },
  { name: 'Kavita Rao', role: 'Wakad Resident', initials: 'KR', rating: 5, service: 'Swedish Massage', bgColor: '#A07855', text: 'Absolutely divine Swedish massage session! The therapist was incredibly professional and the environment was so peaceful. I felt a decade younger walking out. This is my new favourite place in Pune.' },
  { name: 'Amit & Sunita Desai', role: 'Aundh Couple', initials: 'AD', rating: 5, service: 'Relaxation Session', bgColor: '#9C8B7A', text: 'We\'ve been to many spas across India but Serenity Luxe stands out for its genuineness. The service is personalised, the products are premium and the entire team is warm and welcoming.' },
  { name: 'Rohan Kulkarni', role: 'Baner IT Professional', initials: 'RK', rating: 5, service: 'Head Massage', bgColor: '#C9A96E', text: 'After a stressful week, the head massage here was exactly what I needed. Pressure was perfect, the ambience was serene and I slept better than I have in months. Absolutely worth every rupee.' },
]

export default function TestimonialsPage() {
  const navigate = useNavigate()

  return (
    <PageTransition>
      <SEOMeta
        title="Testimonials – Serenity Luxe Salon & Spa | Client Reviews & Stories"
        description="Read what our guests from Pimple Nilakh, Baner, Wakad and Aundh say about their premium experience at Serenity Luxe Salon and Spa, Pune."
        keywords="serenity luxe reviews, spa reviews pune, salon testimonials pimple nilakh"
      />

      <PageHero
        tag="Client Love"
        title="What Our Guests Say"
        subtitle="Real experiences from our beloved clients across Pimple Nilakh, Baner, Wakad and Aundh — stories of transformation and relaxation."
      />

      {/* Overall Rating Strip */}
      <section style={{ background: 'white', padding: '2rem 0', borderBottom: '1px solid #E8DCCF' }}>
        <div className="container-luxe">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '3rem' }}>
            {[
              { platform: 'Google Reviews', rating: '5.0', count: '100+', color: '#4285F4' },
              { platform: 'Overall Rating', rating: '5.0', count: '500+ Clients', color: '#C9A96E' },
              { platform: 'Repeat Visitors', rating: '90%', count: 'Come back', color: '#8FAF8A' },
            ].map((r, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <div style={{ display: 'flex', gap: '0.25rem', justifyContent: 'center', marginBottom: '0.375rem' }}>
                  {[1,2,3,4,5].map(s => <FaStar key={s} size={16} color="#C9A96E" />)}
                </div>
                <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '2rem', fontWeight: 500, color: '#3D3530', margin: 0 }}>{r.rating}</p>
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.75rem', color: '#9C8B7A', margin: 0 }}>{r.count} · {r.platform}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All Reviews */}
      <section style={{ background: '#F5EFE6', padding: '5rem 0' }}>
        <div className="container-luxe">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.25rem' }}>
            {allReviews.map((r, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: (i % 3) * 0.1, duration: 0.55 }}
                style={{ background: 'white', borderRadius: '1.5rem', padding: '1.75rem', border: '1px solid rgba(232,220,207,0.55)', display: 'flex', flexDirection: 'column', boxShadow: '0 2px 20px rgba(60,50,40,0.06)' }}
                whileHover={{ y: -5, boxShadow: '0 10px 35px rgba(60,50,40,0.12)' }}
              >
                {/* Quote icon */}
                <FaQuoteLeft size={32} color="rgba(201,169,110,0.18)" style={{ marginBottom: '1rem' }} />
                {/* Stars */}
                <div style={{ display: 'flex', gap: '0.25rem', marginBottom: '1rem' }}>
                  {Array.from({ length: r.rating }).map((_, si) => <FaStar key={si} size={14} color="#C9A96E" />)}
                </div>
                {/* Review text */}
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.9rem', color: '#9C8B7A', lineHeight: '1.75', fontStyle: 'italic', flex: 1, marginBottom: '1.25rem' }}>
                  "{r.text}"
                </p>
                {/* Service tag */}
                <div style={{ marginBottom: '1.25rem' }}>
                  <span className="tag-badge">{r.service}</span>
                </div>
                {/* Divider */}
                <div style={{ height: '1px', background: '#E8DCCF', marginBottom: '1rem' }} />
                {/* Reviewer */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '50%', background: r.bgColor, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '0.9rem', fontWeight: 600, color: '#FEFAF4' }}>{r.initials}</span>
                  </div>
                  <div>
                    <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', fontWeight: 600, color: '#3D3530', margin: 0 }}>{r.name}</p>
                    <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.75rem', color: '#9C8B7A', margin: 0 }}>{r.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: '#FEFAF4', padding: '4.5rem 0' }}>
        <div className="container-luxe" style={{ textAlign: 'center' }}>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <p className="gold-label" style={{ marginBottom: '0.75rem' }}>Join Our Happy Clients</p>
            <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '2.5rem', fontWeight: 300, color: '#3D3530', marginBottom: '1rem' }}>
              Ready to Write Your Own Story?
            </h3>
            <p className="subtext" style={{ maxWidth: '30rem', margin: '0 auto 2rem' }}>
              Experience why hundreds of guests from across Pune trust Serenity Luxe for their beauty and wellness needs.
            </p>
            <button onClick={() => navigate('/contact')} className="btn-primary">
              Book Your Experience <FiArrowRight size={15} />
            </button>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  )
}
