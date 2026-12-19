import { useEffect, useState } from 'react'
import { Navbar, Footer } from '../../components/layout/PublicLayout.jsx'
import { Link, useLocation } from 'react-router-dom'
import { useSEO } from '../../hooks/useSEO'
import { BRAND } from '../../config/brandAssets'
import { teamAPI } from '../../services/api'
import PublicCta from '../../components/common/PublicCta.jsx'
import { Spinner } from '../../components/common/index.jsx'
import {
  ArrowRight, Target, Eye, Lightbulb, Shield, Library, BadgeCheck, Award, CheckCircle,
  Facebook, Linkedin, Instagram,
} from 'lucide-react'

const ICONS = {
  badge: BadgeCheck,
  shield: Shield,
  lightbulb: Lightbulb,
  award: Award,
  library: Library,
}

const TikTokIcon = ({ size = 16 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
    <path d="M16.5 3c.3 2.1 1.6 3.6 3.5 3.85v2.3c-1.2.1-2.4-.2-3.5-.83v5.93c0 3-2.1 5.32-5 5.32s-5-2.3-5-5.12 2.4-5.12 5.3-4.92v2.42c-.3-.1-.6-.13-.9-.13-1.4 0-2.5 1.13-2.5 2.63s1.1 2.6 2.5 2.6 2.6-1.2 2.6-2.7V3h2.5z"/>
  </svg>
)

function TeamAvatar({ name, photo }) {
  const initials = name?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() || '?'
  return (
    <div className="about-team-ava">
      {photo ? <img src={photo} alt={name} /> : initials}
    </div>
  )
}

export default function About() {
  const { about } = BRAND
  const location = useLocation()
  const [members, setMembers] = useState([])
  const [loadingTeam, setLoadingTeam] = useState(true)

  useSEO({
    title: 'About Us',
    description: about.intro,
    path: '/about',
  })

  useEffect(() => {
    teamAPI.publicList()
      .then(r => setMembers(r.data.data || []))
      .catch(() => setMembers([]))
      .finally(() => setLoadingTeam(false))
  }, [])

  useEffect(() => {
    const id = location.hash.replace('#', '')
    if (!id) return
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [location.hash])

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
              <Link to="/about#leadership" className="btn btn-secondary btn-lg">Leadership & Team <ArrowRight size={16} /></Link>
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

      <section id="vision" className="pub-section pub-section-alt about-anchor">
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

      <section id="leadership" className="pub-section pub-section-alt about-anchor">
        <div className="pub-inner">
          <div className="about-team-header">
            <div>
              <div className="section-tag" style={{ marginBottom: 12 }}>Leadership & Team</div>
              <h2 className="section-h" style={{ marginBottom: 16 }}>Leadership & Team</h2>
              <p className="about-prose about-team-intro">
                Meet the leadership and specialists who support healthcare consultancy, learning, Talk Relief™, and events.
              </p>
            </div>
            <div className="about-team-banner-wrap">
              <img src={BRAND.photos.aboutTeam} alt="TUSMAAL Institute team" className="about-team-banner" />
            </div>
          </div>

          {loadingTeam ? (
            <div style={{ display: 'flex', justifyContent: 'center', padding: 40 }}><Spinner /></div>
          ) : members.length === 0 ? (
            <div className="card card-body" style={{ textAlign: 'center' }}>
              <p className="about-prose" style={{ margin: '0 auto' }}>
                Team profiles will appear here once they are published. For introductions, contact the institute.
              </p>
            </div>
          ) : (
            <div className="about-team-grid">
              {members.map(member => (
                <div key={member.id} className="about-team-card">
                  <TeamAvatar name={member.full_name} photo={member.photo} />
                  <div className="about-team-name">{member.full_name}</div>
                  {member.role && <div className="about-team-role">{member.role}</div>}
                  {member.bio && <p className="about-team-bio">{member.bio}</p>}
                  <div className="about-team-socials">
                    {member.social_facebook && <a className="about-team-social" href={member.social_facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook size={15} /></a>}
                    {member.social_linkedin && <a className="about-team-social" href={member.social_linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={15} /></a>}
                    {member.social_instagram && <a className="about-team-social" href={member.social_instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={15} /></a>}
                    {member.social_tiktok && <a className="about-team-social" href={member.social_tiktok} target="_blank" rel="noreferrer" aria-label="TikTok"><TikTokIcon size={15} /></a>}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section id="approach" className="pub-section about-anchor">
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
