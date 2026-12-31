import type { Metadata } from 'next';
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-space-grotesk',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://renvea.in'),
  title: 'Renvea Labs — Intelligent Craft. Digital Growth.',
  description:
    'Premium IT, AI & Digital Branding Studio. Custom high-performance websites, Android & iOS mobile apps, 24/7 AI chatbots, and architectural brand systems.',
  keywords: [
    'Renvea Labs',
    'Web Development India',
    'Next.js Agency',
    'Mobile App Development',
    'AI Chatbots for Business',
    'Digital Branding Studio',
  ],
  alternates: {
    canonical: 'https://renvea.in',
  },
  openGraph: {
    title: 'Renvea Labs — Intelligent Craft. Digital Growth.',
    description:
      'Custom Websites, Mobile Apps (Android & iOS), AI Chatbots & Digital Branding engineered for high-growth businesses.',
    url: 'https://renvea.in',
    siteName: 'Renvea Labs',
    type: 'website',
    locale: 'en_IN',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Renvea Labs',
    url: 'https://renvea.in',
    email: 'renvealabs@gmail.com',
    telephone: '+91-86398-21063',
    slogan: 'Intelligent Craft. Digital Growth.',
    description:
      'Premium IT, AI and Digital Branding Studio building custom websites, mobile apps, and AI automation systems.',
  };

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased bg-[#0B0F14] text-[#F8FAFC]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        {children}
      </body>
    </html>
  );
}