import './globals.css';

export const metadata = {
  title: 'Chirag Gyanchandani portfolio',
  description: 'Chirag Gyanchandani — Full Stack Developer and AI/ML Engineer. Founder of WantoSolve.',
  authors: [{ name: 'Chirag Gyanchandani' }],
  icons: { icon: { url: '/assets/favicon.svg', type: 'image/svg+xml' } },
  openGraph: {
    type: 'website',
    title: 'Chirag Gyanchandani — Full Stack Developer & AI/ML Engineer',
    description: 'Full stack products, AI-powered workflows and business systems. Founder of WantoSolve. Build · Solve · Grow.',
    images: ['/assets/img/chirag.jpg'],
  },
  twitter: { card: 'summary' },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ff3b2f',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* Loaded as a plain stylesheet so the family names 'Unbounded' / 'Space Grotesk'
            used by the CSS and the SVG project art resolve exactly as before. */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Unbounded:wght@500;700;900&family=Space+Grotesk:wght@400;500;700&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
