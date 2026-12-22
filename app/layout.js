import '../ui/index.css';

export const metadata = {
  title: 'Tusmaal — Online Courses',
  description: 'Tusmaal e-learning. Practical courses, live classes, quizzes, and certificates.',
  applicationName: 'Tusmaal',
  manifest: '/manifest.json',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/ResourcesPhotos/tusmaal-favicon-32.png', type: 'image/png', sizes: '32x32' },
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
      </head>
      <body>{children}</body>
    </html>
  );
}
