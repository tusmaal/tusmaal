import { useEffect, useState } from 'react'
import { Navbar, Footer } from '../../components/layout/PublicLayout.jsx'
import { useSEO } from '../../hooks/useSEO'
import { TEAM_MEMBERS } from '../../config/brandAssets'
import PublicCta from '../../components/common/PublicCta.jsx'
import { teamAPI } from '../../services/api'
import { Facebook, Linkedin, Instagram } from 'lucide-react'

const TikTokIcon = ({ size = 16 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
    <path d="M16.5 3c.3 2.1 1.6 3.6 3.5 3.85v2.3c-1.2.1-2.4-.2-3.5-.83v5.93c0 3-2.1 5.32-5 5.32s-5-2.3-5-5.12 2.4-5.12 5.3-4.92v2.42c-.3-.1-.6-.13-.9-.13-1.4 0-2.5 1.13-2.5 2.63s1.1 2.6 2.5 2.6 2.6-1.2 2.6-2.7V3h2.5z"/>
  </svg>
)

function normalizeMember(member) {
  return {
    id: member.id,
    full_name: member.full_name,
    role: member.role,
    title: member.title || '',
    bio: member.bio || '',
    motto: member.motto || '',
    photo: member.photo || '',
    social_facebook: member.social_facebook,
    social_linkedin: member.social_linkedin,
    social_instagram: member.social_instagram,
    social_tiktok: member.social_tiktok,
  }
}

export default function Leadership() {
  const [members, setMembers] = useState(TEAM_MEMBERS.map(normalizeMember))
  const [activeMember, setActiveMember] = useState(0)
  const member = members[activeMember]

  useSEO({
    title: 'Leadership & Team',
    description: 'Leadership and team of TUSMAAL Institute.',
    path: '/about/leadership',
  })

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    teamAPI.publicList()
      .then(r => {
        const remote = (r.data.data || []).map(normalizeMember)
        const extras = remote.filter(item =>
          !TEAM_MEMBERS.some(lead => lead.full_name.toLowerCase() === item.full_name.toLowerCase())
        )
        setMembers([...TEAM_MEMBERS.map(normalizeMember), ...extras])
      })
      .catch(() => setMembers(TEAM_MEMBERS.map(normalizeMember)))
  }, [])

  return (
    <div className="lead-page">
      <Navbar />
      <div className="about-hero">
        <div className="about-hero-grid" />
        <div className="about-hero-orb" />
        <div className="about-hero-inner about-hero-inner--solo">
          <div className="about-hero-copy">
            <div className="section-tag">About Us</div>
            <h1 className="about-hero-title">Leadership & Team</h1>
            <p className="about-hero-text">
              Meet the leadership and specialists who support healthcare consultancy, learning, Talk Relief™, and events.
            </p>
          </div>
        </div>
      </div>

      {member && (
        <section className="lead-stage">
          <div className="pub-inner lead-profile">
            <div className="lead-portrait-wrap">
              <div className="lead-portrait-frame" aria-hidden="true" />
              <figure className="lead-portrait">
                {member.photo ? (
                  <img src={member.photo} alt={member.full_name} />
                ) : (
                  <span className="lead-portrait-fallback">
                    {member.full_name.split(' ').map(part => part[0]).join('').slice(0, 2)}
                  </span>
                )}
                <figcaption>
                  <span>{String(activeMember + 1).padStart(2, '0')}</span>
                  {member.role}
                </figcaption>
              </figure>
            </div>

            <div className="lead-copy">
              <p className="lead-kicker">Leadership profile</p>
              <h2>{member.full_name}</h2>
              {member.role && <p className="lead-role">{member.role}</p>}
              {member.title && <p className="lead-title">{member.title}</p>}
              {member.bio && <p className="lead-bio">{member.bio}</p>}
              {member.motto && (
                <blockquote className="lead-motto">
                  <span>Professional Motto</span>
                  {member.motto}
                </blockquote>
              )}
              <div className="about-team-socials lead-socials">
                {member.social_facebook && <a className="about-team-social" href={member.social_facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook size={15} /></a>}
                {member.social_linkedin && <a className="about-team-social" href={member.social_linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={15} /></a>}
                {member.social_instagram && <a className="about-team-social" href={member.social_instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={15} /></a>}
                {member.social_tiktok && <a className="about-team-social" href={member.social_tiktok} target="_blank" rel="noreferrer" aria-label="TikTok"><TikTokIcon size={15} /></a>}
              </div>
            </div>
          </div>

          {members.length > 1 && (
            <div className="pub-inner lead-switcher">
              {members.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  className={`lead-switch${index === activeMember ? ' is-active' : ''}`}
                  onClick={() => setActiveMember(index)}
                  aria-pressed={index === activeMember}
                >
                  {item.photo ? <img src={item.photo} alt="" /> : <span>{item.full_name.slice(0, 1)}</span>}
                  <strong>{item.full_name}</strong>
                </button>
              ))}
            </div>
          )}
        </section>
      )}

      <PublicCta />
      <Footer />
    </div>
  )
}
