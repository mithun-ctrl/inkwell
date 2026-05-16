import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'https://www.cinedairy.fun'),
  title: {
    default: 'Inkwell | Modern Publishing Platform',
    template: '%s | Inkwell',
  },
  description: 'A premium publishing platform for modern creators.',
  openGraph: {
    title: 'Inkwell | Modern Publishing Platform',
    description: 'A premium publishing platform for modern creators.',
    url: '/',
    siteName: 'Inkwell',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Inkwell | Modern Publishing Platform',
    description: 'A premium publishing platform for modern creators.',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} antialiased min-h-screen bg-background text-foreground`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
