import type { Metadata } from 'next';

import Footer from '@/components/footer';
import Header from '@/components/header';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://qnon.kr'),
  title: '메추리알 - 메뉴 추천',
  description: '배는 고픈데 어떤 걸 먹아야 좋을까?',
  openGraph: {
    title: '메추리알 - 메뉴 추천',
    description: '배는 고픈데 어떤 걸 먹아야 좋을까?',
    url: 'https://qnon.kr/mechu',
    type: 'website',
    images: [{ url: 'https://qnon.kr/mechu/og.png', width: 1200, height: 630 }],
  },
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
