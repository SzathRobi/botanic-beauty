import { Metadata } from 'next'
import { redirect } from 'next/navigation'

import Footer from '@/components/Footer'
import { HOME_ROUTE } from '@/constants/routes.constants'

import KralkiBooking from './components/KralkiBooking'

export const metadata: Metadata = {
  title: 'Botanic Beauty Hajszalon | Időpontfoglalás',
  description:
    'Foglalj időpontot a Botanic Beauty szalonba online! Gyors és kényelmes időpontfoglalási rendszerünk segítségével egyszerűen választhatsz időpontot.',
  keywords: [
    'fodrászat időpontfoglalás Budapest',
    'fodrászat időpontfoglalás Újpest',
    'hajvágás időpont Budapest',
    'hajvágás időpont Újpest',
    'hajfestés időpontfoglalás',
    'vegán fodrász időpontfoglalás',
    'fenntartható hajápolás időpontfoglalás',
    'állatbarát fodrászat időpont',
  ],
  openGraph: {
    url: 'https://www.botanic-beauty.hu/idopontfoglalas',
    type: 'website',
    title: 'Botanic Beauty Hajszalon | Időpontfoglalás',
    description:
      'Foglalj időpontot a Botanic Beauty szalonba online! Gyors és kényelmes időpontfoglalási rendszerünk segítségével egyszerűen választhatsz időpontot.',
    images: [
      {
        url: 'https://www.botanic-beauty.hu/logo-google-square.png',
        width: 1200,
        height: 1200,
        alt: 'Botanic Beauty Logo',
      },
      {
        url: 'https://www.botanic-beauty.hu/logo-google-wide.png',
        width: 1200,
        height: 630,
        alt: 'Botanic Beauty Logo',
      },
    ],
  },
}

// The original flow is preserved in components/LegacyBookingPage.tsx.
const BookingPage = () => {
  if (process.env.IS_BOOKING_AVAILABLE !== 'true') {
    return redirect(HOME_ROUTE)
  }

  return (
    <>
      <KralkiBooking />
      <Footer />
    </>
  )
}

export default BookingPage
