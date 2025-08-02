import { Header } from '@/components/Header/Header'
import './globals.css'
import type { Metadata } from 'next'
import {  STIX_Two_Text } from 'next/font/google'
import { Footer } from '@/components/Footer/Footer'

const inter = STIX_Two_Text({ subsets: ['cyrillic', 'cyrillic-ext'] })

export const metadata: Metadata = {
  title: 'Совет ректоров ВУЗов Приморского края',
  description: 'Сайт совета ректоров ВУЗов Приморского края',
  openGraph: {
    type: 'website',
    siteName: 'Совет ректоров Приморского края',
    locale: 'ru_RU',
    countryName: 'Russia', 
  }
}

type RootLayoutProps = {
  children: React.ReactNode
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="ru">
      <body className={inter.className}>
        <div className='page-container'>
          <Header />
          <main className='content-container'>
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  )
}