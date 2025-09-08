import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'EcoStyle Match',
  description: 'Discover eco-friendly fashion that perfectly matches your style',
  openGraph: {
    title: 'EcoStyle Match',
    description: 'Discover eco-friendly fashion that perfectly matches your style',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          <div className="min-h-screen leaf-pattern">
            {children}
          </div>
        </Providers>
      </body>
    </html>
  );
}
