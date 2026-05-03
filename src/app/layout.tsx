import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

import StoreProvider from '@/components/Providers/StoreProvider';

import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'InstaStories',
  description: 'Instagram Stories Clone',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
