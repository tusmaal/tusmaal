import { Link, Navigate, useParams } from 'react-router-dom'
import { Navbar, Footer } from '../../components/layout/PublicLayout.jsx'
import { useSEO } from '../../hooks/useSEO'
import { SERVICES } from '../../config/brandAssets'
import PublicCta from '../../components/common/PublicCta.jsx'
import { ArrowRight, CheckCircle } from 'lucide-react'

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = SERVICES.find(item => item.slug === slug)

  useSEO({
    title: service ? service.label : 'Service',
    description: service ? service.summary : 'TUSMAAL Institute services.',
    path: service ? service.path : '/services',
  })

  if (!service) return <Navigate to="/services" replace />

  return (
    <div>
      <Navbar />
      <div className="about-hero">
        <div className="about-hero-grid" />
        <div className="about-hero-orb" />
        <div className="about-hero-inner about-hero-inner--solo">
          <div className="about-hero-copy">
            <div className="section-tag">{service.featured ? 'Primary service' : 'Our Services'}</div>
            <h1 className="about-hero-title">{service.label}</h1>
            <p className="about-hero-text">{service.summary}</p>
            <div className="about-hero-btns">
              <Link to="/contact" className="btn btn-secondary btn-lg">
                {service.slug === 'healthcare-consultancy' ? 'Request Consultancy' : 'Contact Us'} <ArrowRight size={16} />
              </Link>
              {service.slug === 'learning' && (
                <Link to="/courses" className="btn btn-ghost-white btn-lg">Browse Courses</Link>
              )}
            </div>
          </div>
        </div>
      </div>

      <section className="pub-section">
        <div className="pub-inner">
          <div className="section-tag">What we offer</div>
          <h2 className="section-h" style={{ marginBottom: 24 }}>{service.label}</h2>
          <div className="grid-2">
            {service.items.map(item => (
              <div key={item} className="card card-body" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <CheckCircle size={18} color="var(--brand-secondary)" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PublicCta />
      <Footer />
    </div>
  )
}
