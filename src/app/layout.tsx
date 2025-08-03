import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Toaster } from '@/components/ui/toaster';
import { GsapProvider } from '@/components/GsapProvider';
import { ThemeProvider } from '@/components/ThemeProvider';
import { ScrollProgress } from '@/components/ScrollProgress';

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
});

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
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <GsapProvider>
            <ScrollProgress />
            <Header />
            <main>{children}</main>
            <Footer />
            <Toaster />
          </GsapProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
