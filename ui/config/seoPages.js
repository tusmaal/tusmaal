import { PROJECTS, SERVICES } from './brandAssets'

export const SITE_URL = 'https://www.tusmaalinstitute.org'
export const SITE_NAME = 'TUSMAAL Institute'
export const DEFAULT_TITLE = 'TUSMAAL Institute | Learning, Consultancy and Events'
export const DEFAULT_DESCRIPTION =
  'TUSMAAL Institute in Mogadishu offers professional learning, healthcare consultancy, personal support and events for individuals and institutions.'
export const LOGO_URL = `${SITE_URL}/ResourcesPhotos/tusmaal-icon-512.png`

const pages = {
  '/': {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    absoluteTitle: true,
  },
  '/about': {
    title: 'About Us',
    description:
      'TUSMAAL Institute is a professional learning, healthcare consultancy, personal support and events institution in Mogadishu.',
  },
  '/about/leadership': {
    title: 'Leadership & Team',
    description: 'Meet the leadership and team of TUSMAAL Institute.',
  },
  '/services': {
    title: 'Our Services',
    description: 'Healthcare Consultancy, Learning, Talk Relief™, and Events from TUSMAAL Institute.',
  },
  '/projects': {
    title: 'Our Projects',
    description: 'Projects and professional achievements from TUSMAAL Institute.',
  },
  '/news': {
    title: 'News & Insights',
    description: 'Latest updates, news, and insights from TUSMAAL Institute.',
  },
  '/courses': {
    title: 'Courses',
    description: 'Browse professional courses from TUSMAAL Institute.',
  },
  '/alumni': {
    title: 'Alumni',
    description: 'Alumni stories from TUSMAAL Institute.',
  },
  '/faq': {
    title: 'FAQ',
    description: 'Answers to common questions about TUSMAAL Institute.',
  },
  '/contact': {
    title: 'Contact Us',
    description: 'Contact TUSMAAL Institute by email at info@tusmaalinstitute.org or phone +252 617 090076.',
  },
  '/verify': {
    title: 'Verify Certificate',
    description: 'Verify a TUSMAAL Institute certificate using its serial number or QR code.',
  },
  '/login': {
    title: 'Sign In',
    description: 'Sign in to your TUSMAAL Institute account.',
    noIndex: true,
  },
  '/register': {
    title: 'Create an Account',
    description: 'Create a TUSMAAL Institute account.',
    noIndex: true,
  },
}

for (const service of SERVICES) {
  pages[service.path] = {
    title: service.label,
    description: `${service.summary} Offered by TUSMAAL Institute.`,
  }
}

for (const project of PROJECTS) {
  pages[`/projects/${project.slug}`] = {
    title: project.title,
    description: `${project.title} — ${project.category}. A project from TUSMAAL Institute.`,
  }
}

export const PUBLIC_SITEMAP_PATHS = [
  '/',
  '/about',
  '/about/leadership',
  '/services',
  ...SERVICES.map(service => service.path),
  '/projects',
  ...PROJECTS.map(project => `/projects/${project.slug}`),
  '/news',
  '/courses',
  '/alumni',
  '/faq',
  '/contact',
  '/verify',
]

function normalizePath(pathname = '/') {
  const path = String(pathname || '/').split('?')[0].split('#')[0]
  if (!path || path === '/') return '/'
  return path.replace(/\/+$/, '') || '/'
}

export function seoForPath(pathname) {
  const path = normalizePath(pathname)

  if (
    path === '/admin' ||
    path.startsWith('/admin/') ||
    path === '/teacher' ||
    path.startsWith('/teacher/') ||
    path === '/student' ||
    path.startsWith('/student/')
  ) {
    return {
      title: SITE_NAME,
      description: DEFAULT_DESCRIPTION,
      absoluteTitle: true,
      noIndex: true,
    }
  }

  if (pages[path]) return pages[path]

  if (path.startsWith('/courses/')) {
    return {
      title: 'Course',
      description: 'A professional course from TUSMAAL Institute.',
    }
  }

  return {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    absoluteTitle: true,
  }
}

export function fullTitle(page) {
  if (!page?.title || page.absoluteTitle || page.title === DEFAULT_TITLE) return DEFAULT_TITLE
  return `${page.title} | ${SITE_NAME}`
}

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'EducationalOrganization',
        '@id': `${SITE_URL}/#organization`,
        name: SITE_NAME,
        alternateName: ['Tusmaal Institute', 'Tusmaal', 'TUSMAAL'],
        url: SITE_URL,
        logo: LOGO_URL,
        image: LOGO_URL,
        email: 'info@tusmaalinstitute.org',
        telephone: '+252617090076',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Mogadishu',
          addressCountry: 'SO',
        },
        description: DEFAULT_DESCRIPTION,
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        alternateName: ['Tusmaal Institute', 'Tusmaal'],
        publisher: { '@id': `${SITE_URL}/#organization` },
        inLanguage: 'en',
      },
    ],
  }
}
