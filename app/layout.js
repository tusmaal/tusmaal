import '../ui/index.css';
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  LOGO_URL,
  SITE_NAME,
  SITE_URL,
  organizationJsonLd,
} from '../ui/config/seoPages';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  keywords: [
    'TUSMAAL Institute',
    'Tusmaal Institute',
    'Tusmaal',
    'Mogadishu',
    'professional learning',
    'healthcare consultancy',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: LOGO_URL,
        width: 512,
        height: 512,
        alt: SITE_NAME,
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [LOGO_URL],
  },
  robots: {
    index: true,
    follow: true,
  },
  manifest: '/manifest.json',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/ResourcesPhotos/tusmaal-favicon-48.png', type: 'image/png', sizes: '48x48' },
      { url: '/ResourcesPhotos/tusmaal-favicon-32.png', type: 'image/png', sizes: '32x32' },
      { url: '/ResourcesPhotos/tusmaal-icon-192.png', type: 'image/png', sizes: '192x192' },
      { url: '/ResourcesPhotos/tusmaal-icon-512.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: '/ResourcesPhotos/tusmaal-apple-touch.png',
  },
};

export const viewport = {
  themeColor: '#15184b',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <meta property="og:site_name" content={SITE_NAME} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
        />
      </head>
      <body>
        <noscript>
          <p>
            <a href="/about">About Us</a>
            {' · '}
            <a href="/services">Our Services</a>
            {' · '}
            <a href="/projects">Our Projects</a>
            {' · '}
            <a href="/contact">Contact Us</a>
          </p>
        </noscript>
        {children}
      </body>
    </html>
  );
}
