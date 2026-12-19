import { Link } from 'react-router-dom'
import { Navbar, Footer } from '../../components/layout/PublicLayout.jsx'
import { useSEO } from '../../hooks/useSEO'
import { PROJECTS } from '../../config/brandAssets'
import PublicCta from '../../components/common/PublicCta.jsx'
import { BarChart3, Globe, HeartHandshake } from 'lucide-react'

const PROJECT_ICONS = {
  'digital-transformation-publications': Globe,
  'patient-experience-business-development': HeartHandshake,
  'performance-management-reporting': BarChart3,
}

export default function Projects() {
  useSEO({
    title: 'Our Projects',
    description: 'Projects and professional achievements from TUSMAAL Institute.',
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
            <h1 className="about-hero-title">Our Projects</h1>
            <p className="about-hero-text">
              Professional achievements across digital transformation, patient experience, and hospital performance.
            </p>
          </div>
        </div>
      </div>

      <section className="pub-section project-folders-section">
        <div className="pub-inner">
          <div className="project-folders">
            {PROJECTS.map((project, index) => {
              const Icon = PROJECT_ICONS[project.slug]
              const number = String(index + 1).padStart(2, '0')
              return (
                <Link
                  key={project.slug}
                  to={`/projects/${project.slug}`}
                  className={`project-folder project-folder--${index + 1}`}
                  style={{ '--i': index }}
                  aria-label={`Open PDF for ${project.title}`}
                >
                  <div className="project-folder-tab">
                    <span>Project</span>
                    <strong>{number}</strong>
                  </div>
                  <div className="project-folder-body">
                    <div className="project-folder-icon" aria-hidden="true">
                      {Icon ? <Icon size={28} strokeWidth={1.6} /> : null}
                    </div>
                    <div className="project-folder-copy">
                      <p className="project-folder-kicker">{project.category}</p>
                      <h2 className="project-folder-title">{project.title}</h2>
                      <ul className="project-folder-points">
                        {project.items.map(item => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                      <span className="project-folder-action">View PDF</span>
                    </div>
                  </div>
                </Link>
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
