import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'EVA LAST Zimbabwe | Premium Composite Decking',
  description:
    'EVA LAST Zimbabwe delivers premium composite decking and wall cladding solutions engineered for African climates. Luxury outdoor living, low maintenance, UV resistant.',
  keywords: 'composite decking Zimbabwe, outdoor decking, EVA LAST, luxury decking, wall cladding',
  openGraph: {
    title: 'EVA LAST Zimbabwe | Premium Composite Decking',
    description: 'Luxury outdoor living engineered for African climates.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,300;1,400;1,600&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-charcoal text-cream antialiased">{children}</body>
    </html>
  );
}
