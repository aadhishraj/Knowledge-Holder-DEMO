import type { Metadata } from 'next'
import './globals.css'
import { ThemeProvider } from '@/components/ThemeProvider'
import { ModalProvider } from '@/components/DevModal'

export const metadata: Metadata = {
  title: 'Knowledge App — Capture. Organize. Learn.',
  description:
    'Turn everything you find online into structured knowledge. Articles, videos, products — all in one elegant workspace.',
  openGraph: {
    title: 'Knowledge App',
    description: 'Your personal knowledge management Chrome extension.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-stone-50 dark:bg-[#0e0d0b] text-stone-900 dark:text-stone-100 transition-colors duration-300">
        <ThemeProvider>
          {/* ModalProvider wraps everything so Footer's useModal()
              always finds the context, regardless of page */}
          <ModalProvider>
            {children}
          </ModalProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
