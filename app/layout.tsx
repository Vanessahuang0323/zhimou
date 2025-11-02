import type { Metadata } from 'next';
import { Noto_Sans_TC, Noto_Serif_TC } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CartSidebar } from '@/components/cart/CartSidebar';

const notoSansTC = Noto_Sans_TC({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const notoSerifTC = Noto_Serif_TC({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-serif',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: {
    default: '織某行銷工作室 | 文化價值的翻譯與共創',
    template: '%s | 織某行銷工作室',
  },
  description: '專注協助非主流文化產業與地方微型品牌找到目標受眾。我們串連創作者與消費者，讓文化以更貼近生活的形式被重新理解。',
  keywords: ['原住民文創', '文化行銷', '品牌定位', '社群經營', '專案企劃', '太魯閣族', '伊蔣藝術工作室'],
  authors: [{ name: '織某行銷工作室' }],
  creator: '織某行銷工作室',
  publisher: '織某行銷工作室',
  openGraph: {
    type: 'website',
    locale: 'zh_TW',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
    siteName: '織某行銷工作室',
    title: '織某行銷工作室 | 文化價值的翻譯與共創',
    description: '專注協助非主流文化產業與地方微型品牌找到目標受眾',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: '織某行銷工作室',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '織某行銷工作室',
    description: '文化價值的翻譯與共創',
    images: ['/twitter-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-TW" className={`${notoSansTC.variable} ${notoSerifTC.variable}`}>
      <body>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <CartSidebar />
      </body>
    </html>
  );
}

