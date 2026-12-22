import { BRAND, CONTACT, PROJECTS, SERVICES, TEAM_MEMBERS } from '../ui/config/brandAssets'
import { DEFAULT_DESCRIPTION, SITE_NAME, seoForPath } from '../ui/config/seoPages'

const NAV = [
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Our Services' },
  { href: '/projects', label: 'Our Projects' },
  { href: '/news', label: 'News & Insights' },
  { href: '/about/leadership', label: 'Leadership & Team' },
  { href: '/contact', label: 'Contact Us' },
]

function isPrivatePath(path) {
  return (
    path === '/admin' ||
    path.startsWith('/admin/') ||
    path === '/teacher' ||
    path.startsWith('/teacher/') ||
    path === '/student' ||
    path.startsWith('/student/')
  )
}

function pageBody(path) {
  const page = seoForPath(path)
  const service = SERVICES.find(item => item.path === path)
  const project = PROJECTS.find(item => `/projects/${item.slug}` === path)

  if (path === '/') {
    return (
      <>
        <h1>{SITE_NAME}</h1>
        <p className="seo-shell-lead">{BRAND.heroHeading}</p>
        <p>{DEFAULT_DESCRIPTION}</p>
        <section>
          <h2>Our Services</h2>
          <ul>
            {SERVICES.map(item => (
              <li key={item.slug}>
                <a href={item.path}>{item.label}</a>
                <p>{item.summary}</p>
              </li>
            ))}
          </ul>
        </section>
      </>
    )
  }

  if (path === '/about') {
    return (
      <>
        <h1>About Us</h1>
        <p>{BRAND.about.intro}</p>
        <h2>Vision</h2>
        <p>{BRAND.about.vision}</p>
        <h2>Mission</h2>
        <p>{BRAND.about.mission}</p>
      </>
    )
  }

  if (path === '/about/leadership') {
    const president = TEAM_MEMBERS[0]
    return (
      <>
        <h1>Leadership & Team</h1>
        <p>{president.full_name}, {president.role}.</p>
        <p>{president.bio}</p>
      </>
    )
  }

  if (path === '/services') {
    return (
      <>
        <h1>Our Services</h1>
        <p>{page.description}</p>
        <ul>
          {SERVICES.map(item => (
            <li key={item.slug}>
              <a href={item.path}>{item.label}</a>
              <p>{item.summary}</p>
            </li>
          ))}
        </ul>
      </>
    )
  }

  if (service) {
    return (
      <>
        <h1>{service.label}</h1>
        <p>{service.summary}</p>
        <ul>
          {service.items.map(item => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        {service.video && (
          <section>
            <h2>{service.label}</h2>
            <p>TUSMAAL Institute helps hospitals and health teams strengthen daily operations, patient experience, and growth.</p>
          </section>
        )}
      </>
    )
  }

  if (path === '/projects') {
    return (
      <>
        <h1>Our Projects</h1>
        <p>{page.description}</p>
        <ul>
          {PROJECTS.map(item => (
            <li key={item.slug}>
              <a href={`/projects/${item.slug}`}>{item.title}</a>
              <p>{item.items[0]}</p>
            </li>
          ))}
        </ul>
      </>
    )
  }

  if (project) {
    return (
      <>
        <h1>{project.title}</h1>
        <p>{project.category}</p>
        <ul>
          {project.items.map(item => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </>
    )
  }

  if (path === '/contact') {
    return (
      <>
        <h1>Contact Us</h1>
        <p>{page.description}</p>
        <p>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        </p>
        <p>
          <a href={CONTACT.phoneTel}>{CONTACT.phone}</a>
        </p>
        <p>Mogadishu, Somalia</p>
      </>
    )
  }

  return (
    <>
      <h1>{page.title === SITE_NAME ? SITE_NAME : page.title}</h1>
      <p>{page.description}</p>
    </>
  )
}

export default function PublicPage({ path }) {
  if (isPrivatePath(path)) {
    return (
      <div className="loading-screen">
        <div className="spinner" />
      </div>
    )
  }

  return (
    <div className="seo-shell">
      <header>
        <a href="/" className="seo-shell-brand">{SITE_NAME}</a>
        <nav aria-label="Main">
          {NAV.map(item => (
            <a key={item.href} href={item.href}>{item.label}</a>
          ))}
        </nav>
      </header>
      <main>{pageBody(path)}</main>
    </div>
  )
}
