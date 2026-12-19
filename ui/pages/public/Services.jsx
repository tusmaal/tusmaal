import { Link } from 'react-router-dom'
import { Navbar, Footer } from '../../components/layout/PublicLayout.jsx'
import { useSEO } from '../../hooks/useSEO'
import { SERVICES } from '../../config/brandAssets'
import PublicCta from '../../components/common/PublicCta.jsx'
import { ArrowRight } from 'lucide-react'

export default function Services() {
  useSEO({
    title: 'Our Services',
    description: 'Healthcare Consultancy, Learning, Talk Relief™, and Events from TUSMAAL Institute.',
    path: '/services',
  })

  return (
    <div>
      <Navbar />
      <div className="about-hero">
        <div className="about-hero-grid" />
        <div className="about-hero-orb" />
        <div className="about-hero-inner about-hero-inner--solo">
          <div className="about-hero-copy">
            <div className="section-tag">Our Services</div>
            <h1 className="about-hero-title">Four ways we support people and institutions</h1>
            <p className="about-hero-text">
              Healthcare Consultancy is our primary service. Learning, Talk Relief™, and Events stay clearly available for teams and professionals who need them.
            </p>
            <div className="about-hero-btns">
              <Link to="/services/healthcare-consultancy" className="btn btn-secondary btn-lg">Healthcare Consultancy <ArrowRight size={16} /></Link>
              <Link to="/contact" className="btn btn-ghost-white btn-lg">Contact Us</Link>
            </div>
          </div>
        </div>
      </div>

      <section className="pub-section">
        <div className="pub-inner">
          <div className="grid-2">
            {SERVICES.map(service => (
              <Link key={service.slug} to={service.path} className="card card-body" style={{ textDecoration: 'none', color: 'inherit' }}>
                {service.featured && <div className="section-tag" style={{ marginBottom: 12 }}>Primary service</div>}
                <h2 className="section-h" style={{ marginBottom: 10, fontSize: 24 }}>{service.label}</h2>
                <p className="section-sub" style={{ marginBottom: 16 }}>{service.summary}</p>
                <span className="pub-footer-link" style={{ marginBottom: 0 }}>View service <ArrowRight size={14} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <PublicCta />
      <Footer />
    </div>
  )
}
