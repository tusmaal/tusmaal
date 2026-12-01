import { Navbar, Footer } from '../../components/layout/PublicLayout.jsx'
import { Link } from 'react-router-dom'
import { useSEO } from '../../hooks/useSEO'
import { BRAND } from '../../config/brandAssets'
import PublicCta from '../../components/common/PublicCta.jsx'
import {
  ArrowRight, Target, Eye, Lightbulb, Shield, Library, BadgeCheck, Award,
  Users, HeartPulse, Files, MessageCircleHeart,
} from 'lucide-react'

const ICONS = {
  badge: BadgeCheck,
  shield: Shield,
  lightbulb: Lightbulb,
  award: Award,
  library: Library,
  users: Users,
  heart: HeartPulse,
  files: Files,
  message: MessageCircleHeart,
}

export default function About() {
  const { about } = BRAND

  useSEO({
    title: 'About Us',
    description: about.intro,
    path: '/about',
  })

  return (
    <div>
      <Navbar />

      <div className="about-hero">
        <div className="about-hero-grid" />
        <div className="about-hero-orb" />
        <div className="about-hero-inner">
          <div className="about-hero-copy">
            <div className="section-tag">About TUSMAAL</div>
            <h1 className="about-hero-title">{about.heroTitle}</h1>
            <p className="about-hero-text">{about.intro}</p>
            <div className="about-hero-btns">
              <Link to="/courses" className="btn btn-secondary btn-lg">Browse Courses <ArrowRight size={16} /></Link>
              <Link to="/contact" className="btn btn-ghost-white btn-lg">Contact Us</Link>
            </div>
          </div>
          <div className="about-hero-media">
            <img src={BRAND.photos.aboutHero} alt="Tusmaal learners studying together" className="about-hero-photo" />
          </div>
        </div>
        <svg viewBox="0 0 1440 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="about-hero-wave">
          <path d="M0 20C360 44 1080 0 1440 20L1440 40L0 40Z" fill="var(--bg)" />
        </svg>
      </div>

      <section className="pub-section pub-section-alt">
        <div className="pub-inner">
          <div className="about-mission">
            <div className="about-mission-photo-wrap">
              <img src={BRAND.photos.aboutMission} alt="A learner studying with Tusmaal" className="about-mission-photo" />
            </div>
            <div className="about-mission-cards">
              <div className="card card-body">
                <div className="about-mission-icon">
                  <Eye color="var(--brand-secondary)" size={22} />
                </div>
                <div className="section-tag" style={{ marginBottom: 12 }}>Our Vision</div>
                <h2 className="section-h" style={{ marginBottom: 16 }}>Our Vision</h2>
                <p className="about-prose about-prose--card">{about.vision}</p>
              </div>
              <div className="card card-body">
                <div className="about-mission-icon about-mission-icon--purple">
                  <Target color="var(--brand-secondary)" size={22} />
                </div>
                <div className="section-tag" style={{ marginBottom: 12 }}>Our Mission</div>
                <h2 className="section-h" style={{ marginBottom: 16 }}>Our Mission</h2>
                <p className="about-prose about-prose--card">{about.mission}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pub-section">
        <div className="pub-inner">
          <div style={{ textAlign: 'center', marginBottom: 52 }}>
            <div className="section-tag" style={{ display: 'inline-flex', margin: '0 auto 16px' }}>Our Solutions</div>
            <h2 className="section-h">Our Solutions</h2>
          </div>
          <div className="about-value-grid">
            {about.solutions.map(item => {
              const Icon = ICONS[item.icon] || Award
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

      <section className="pub-section pub-section-alt">
        <div className="pub-inner">
          <div style={{ textAlign: 'center', marginBottom: 52 }}>
            <div className="section-tag" style={{ display: 'inline-flex', margin: '0 auto 16px' }}>Our Core Values</div>
            <h2 className="section-h">Our Core Values</h2>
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

      <PublicCta />
      <Footer />
    </div>
  )
}
