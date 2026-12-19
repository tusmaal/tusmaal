import { Link } from 'react-router-dom'
import { Navbar, Footer } from '../../components/layout/PublicLayout.jsx'
import { useSEO } from '../../hooks/useSEO'
import PublicCta from '../../components/common/PublicCta.jsx'
import { ArrowRight } from 'lucide-react'

export default function Projects() {
  useSEO({
    title: 'Our Projects',
    description: 'Projects and activities from TUSMAAL Institute.',
    path: '/projects',
  })

  return (
    <div>
      <Navbar />
      <div className="about-hero">
        <div className="about-hero-grid" />
        <div className="about-hero-orb" />
        <div className="about-hero-inner about-hero-inner--solo">
          <div className="about-hero-copy">
            <div className="section-tag">Our Projects</div>
            <h1 className="about-hero-title">Projects and activities</h1>
            <p className="about-hero-text">
              This section will share the institute’s projects and field activities. For partnership or collaboration, contact the team.
            </p>
            <div className="about-hero-btns">
              <Link to="/contact" className="btn btn-secondary btn-lg">Contact Us <ArrowRight size={16} /></Link>
            </div>
          </div>
        </div>
      </div>
      <PublicCta />
      <Footer />
    </div>
  )
}
