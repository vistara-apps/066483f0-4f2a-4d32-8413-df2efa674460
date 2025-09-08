import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { PrivyProvider } from '@privy-io/react-auth'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'EcoStyle Match - Discover Eco-Friendly Fashion',
  description: 'Find stylish, eco-friendly clothing that perfectly matches your personal style preferences.',
  keywords: ['eco-friendly', 'sustainable fashion', 'style matching', 'green clothing', 'ethical fashion'],
  authors: [{ name: 'EcoStyle Match' }],
  openGraph: {
    title: 'EcoStyle Match - Discover Eco-Friendly Fashion',
    description: 'Find stylish, eco-friendly clothing that perfectly matches your personal style preferences.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EcoStyle Match - Discover Eco-Friendly Fashion',
    description: 'Find stylish, eco-friendly clothing that perfectly matches your personal style preferences.',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <PrivyProvider
          appId={process.env.NEXT_PUBLIC_PRIVY_APP_ID || ''}
          config={{
            appearance: {
              theme: 'light',
              accentColor: 'hsl(130, 70%, 45%)',
              logo: '/logo.png',
            },
            embeddedWallets: {
              createOnLogin: 'users-without-wallets',
            },
            loginMethods: ['wallet', 'email', 'sms'],
          }}
        >
          <div className="min-h-screen bg-gradient-surface">
            <main className="container mx-auto max-w-4xl">
              {children}
            </main>
          </div>
        </PrivyProvider>
      </body>
    </html>
  )
}
