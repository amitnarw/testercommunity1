import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Toaster } from '@/components/ui/toaster';
import { GsapProvider } from '@/components/GsapProvider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'TestersCommunity - Get Your App Tested by Real Users',
  description: 'Meet the 14-day closed testing requirement for your Android app with real testers from around the world.',
  keywords: ['Android', 'Google Play', 'app testing', 'closed testing', '14-day testing', 'app developers'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <GsapProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <Toaster />
        </GsapProvider>
      </body>
    </html>
  );
}
