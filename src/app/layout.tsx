import { ReactNode } from 'react';
import { Inter } from "next/font/google";
import type { Metadata } from 'next';
import { StructuredData } from '@/components/seo';
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://cxmelec.com'),
  title: {
    default: '晨芯微 - 专业ASIC芯片设计与交付服务',
    template: '%s | 晨芯微',
  },
  description: '晨芯微科技提供专业的ASIC芯片设计与交付服务，覆盖规格定义到芯片交付的全流程服务，支持10+晶圆厂流程，90+专业工程师团队，2800+ IC交付数量。',
  keywords: ['ASIC设计', 'IC版图设计', '芯片设计', 'RTL设计', '物理实现', '数字前端', '数字后端', 'DFT', '模拟设计', '混合信号', 'Turnkey', '晨芯微', 'NovaCore'],
  authors: [{ name: 'cxmelec' }],
  creator: '晨芯微',
  publisher: '晨芯微',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    url: 'https://cxmelec.com',
    siteName: '晨芯微',
    title: '晨芯微 - 专业ASIC芯片设计与交付服务',
    description: '晨芯微科技提供专业的ASIC芯片设计与交付服务，覆盖规格定义到芯片交付的全流程服务',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'NovaCore ASIC设计服务',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NovaCore - 专业ASIC芯片设计与交付服务',
    description: '晨芯微科技提供专业的ASIC芯片设计与交付服务',
    images: ['/og-image.jpg'],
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
  verification: {
    google: 'your-google-verification-code',
    // yandex: 'your-yandex-verification-code',
    // bing: 'your-bing-verification-code',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh" className={inter.variable} data-scroll-behavior="smooth">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#2c2824" />
      </head>
      <body className="antialiased min-h-screen flex flex-col overflow-x-hidden">
        <StructuredData />
        {children}
      </body>
    </html>
  );
}
