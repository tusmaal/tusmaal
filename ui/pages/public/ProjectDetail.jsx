import { useEffect, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { Navbar, Footer } from '../../components/layout/PublicLayout.jsx'
import { useSEO } from '../../hooks/useSEO'
import { PROJECTS } from '../../config/brandAssets'
import { ArrowLeft, ExternalLink } from 'lucide-react'

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = PROJECTS.find(item => item.slug === slug)
  const [pdfReady, setPdfReady] = useState(false)
  const [pdfMissing, setPdfMissing] = useState(false)

  useSEO({
    title: project ? project.title : 'Project',
    description: project ? `${project.title} — ${project.category}` : 'TUSMAAL Institute project.',
    path: project ? `/projects/${project.slug}` : '/projects',
  })

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  useEffect(() => {
    if (!project?.pdf) {
      setPdfMissing(true)
      setPdfReady(false)
      return
    }

    let cancelled = false
    setPdfReady(false)
    setPdfMissing(false)

    fetch(project.pdf, { method: 'HEAD' })
      .then(res => {
        if (cancelled) return
        if (!res.ok) setPdfMissing(true)
        else setPdfReady(true)
      })
      .catch(() => {
        if (!cancelled) setPdfMissing(true)
      })

    return () => {
      cancelled = true
    }
  }, [project])

  if (!project) return <Navigate to="/projects" replace />

  return (
    <div>
      <Navbar />
      <section className="project-pdf-section">
        <div className="pub-inner">
          <div className="project-pdf-toolbar">
            <div>
              <Link to="/projects" className="project-pdf-back">
                <ArrowLeft size={16} /> Our Projects
              </Link>
              <p className="project-pdf-kicker">{project.category}</p>
              <h1 className="project-pdf-title">{project.title}</h1>
            </div>
            {project.pdf && !pdfMissing && (
              <a href={project.pdf} target="_blank" rel="noreferrer" className="btn btn-secondary">
                Open PDF <ExternalLink size={15} />
              </a>
            )}
          </div>

          {pdfMissing ? (
            <div className="project-pdf-empty">
              The PDF for this project is not available yet.
            </div>
          ) : (
            <div className="project-pdf-frame">
              {pdfReady ? (
                <iframe src={project.pdf} title={`${project.title} PDF`} />
              ) : (
                <div className="project-pdf-empty">Loading PDF…</div>
              )}
            </div>
          )}
        </div>
      </section>
      <Footer />
    </div>
  )
}
