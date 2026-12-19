import { useEffect } from 'react'
import { Navbar, Footer } from '../../components/layout/PublicLayout.jsx'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useSEO } from '../../hooks/useSEO'
import { BRAND } from '../../config/brandAssets'
import PublicCta from '../../components/common/PublicCta.jsx'
import {
  ArrowRight, Target, Eye, Lightbulb, Shield, Library, BadgeCheck, Award, CheckCircle,
} from 'lucide-react'

const ICONS = {
  badge: BadgeCheck,
  shield: Shield,
  lightbulb: Lightbulb,
  award: Award,
  library: Library,
}

export default function About() {
  const { about } = BRAND
  const location = useLocation()
  const navigate = useNavigate()

  useSEO({
    title: 'About Us',
    description: about.intro,
    path: '/about',
  })

  useEffect(() => {
    const id = location.hash.replace('#', '')
    if (!id) return
    if (id === 'leadership') {
      navigate('/about/leadership', { replace: true })
      return
    }
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [location.hash, navigate])

  return (
    <div>
      <Navbar />

      <div id="who-we-are" className="about-hero about-anchor">
        <div className="about-hero-grid" />
        <div className="about-hero-orb" />
        <div className="about-hero-inner">
          <div className="about-hero-copy">
            <div className="section-tag">About Us</div>
            <h1 className="about-hero-title">Who We Are</h1>
            <p className="about-hero-text">{about.intro}</p>
            <div className="about-hero-btns">
              <Link to="/about/leadership" className="btn btn-secondary btn-lg">Leadership & Team <ArrowRight size={16} /></Link>
              <Link to="/contact" className="btn btn-ghost-white btn-lg">Contact Us</Link>
            </div>
          </div>
          <div className="about-hero-media">
            <img src={BRAND.photos.aboutHero} alt="TUSMAAL Institute students and community members" className="about-hero-photo" />
          </div>
        </div>
        <svg viewBox="0 0 1440 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="about-hero-wave">
          <path d="M0 20C360 44 1080 0 1440 20L1440 40L0 40Z" fill="var(--bg)" />
        </svg>
      </div>

      <section id="vision" className="pub-section pub-section-alt about-anchor">
        <div className="pub-inner">
          <div className="about-mission">
            <div className="about-mission-photo-wrap">
              <img src={BRAND.photos.aboutMission} alt="Professionals reviewing research charts and institutional performance" className="about-mission-photo" />
            </div>
            <div className="about-mission-cards">
              <div className="card card-body">
                <div className="about-mission-icon">
                  <Eye color="var(--brand-secondary)" size={22} />
                </div>
                <div className="section-tag" style={{ marginBottom: 12 }}>Vision</div>
                <h2 className="section-h" style={{ marginBottom: 16 }}>Vision</h2>
                <p className="about-prose about-prose--card">{about.vision}</p>
              </div>
              <div id="mission" className="card card-body about-anchor">
                <div className="about-mission-icon about-mission-icon--purple">
                  <Target color="var(--brand-secondary)" size={22} />
                </div>
                <div className="section-tag" style={{ marginBottom: 12 }}>Mission</div>
                <h2 className="section-h" style={{ marginBottom: 16 }}>Mission</h2>
                <p className="about-prose about-prose--card">{about.mission}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="core-values" className="pub-section about-anchor">
        <div className="pub-inner">
          <div style={{ textAlign: 'center', marginBottom: 52 }}>
            <div className="section-tag" style={{ display: 'inline-flex', margin: '0 auto 16px' }}>Core Values</div>
            <h2 className="section-h">Core Values</h2>
          </div>
          <div className="about-value-grid">
            {about.coreValues.map(item => {
              const Icon = ICONS[item.icon] || Lightbulb
              return (
                <div key={item.title} className="about-value-card">
                  <div className="about-value-icon"><Icon size={22} strokeWidth={1.75} /></div>
                  <div className="about-value-title" style={{ marginBottom: 0 }}>{item.title}</div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section id="approach" className="pub-section pub-section-alt about-anchor">
        <div className="pub-inner">
          <div style={{ textAlign: 'center', marginBottom: 52 }}>
            <div className="section-tag" style={{ display: 'inline-flex', margin: '0 auto 16px' }}>Our Approach</div>
            <h2 className="section-h">Our Approach</h2>
          </div>
          <div className="grid-2">
            {about.approach.map(item => (
              <div key={item.title} className="card card-body">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                  <CheckCircle size={18} color="var(--brand-secondary)" />
                  <h3 style={{ margin: 0 }}>{item.title}</h3>
                </div>
                <p className="about-prose about-prose--card">{item.text}</p>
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
