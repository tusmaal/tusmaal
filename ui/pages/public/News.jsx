import { Link } from 'react-router-dom'
import { Navbar, Footer } from '../../components/layout/PublicLayout.jsx'
import { useSEO } from '../../hooks/useSEO'
import PublicCta from '../../components/common/PublicCta.jsx'
import { ArrowRight } from 'lucide-react'

export default function News() {
  useSEO({
    title: 'News & Insights',
    description: 'Latest updates, news, and insights from TUSMAAL Institute.',
    path: '/news',
  })

  return (
    <div>
      <Navbar />
      <div className="about-hero">
        <div className="about-hero-grid" />
        <div className="about-hero-orb" />
        <div className="about-hero-inner about-hero-inner--solo">
          <div className="about-hero-copy">
            <div className="section-tag">News & Insights</div>
            <h1 className="about-hero-title">Latest updates</h1>
            <p className="about-hero-text">
              News, articles, and institute updates will be published here. For media or partnership inquiries, contact the team.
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
