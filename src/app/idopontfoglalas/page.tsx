import { Metadata } from 'next'
import { redirect } from 'next/navigation'

import Footer from '@/components/Footer'
import { HOME_ROUTE } from '@/constants/routes.constants'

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

const KRALKI_BOOKING_URL = 'https://kralki.hu/foglalo/botanic-beauty-hajszalon'

// The original flow is preserved in components/LegacyBookingPage.tsx.
const BookingPage = () => {
  if (process.env.IS_BOOKING_AVAILABLE !== 'true') {
    return redirect(HOME_ROUTE)
  }

  return (
    <>
      <main className="px-2 pb-8 pt-24 sm:px-4">
        <div className="mx-auto max-w-7xl">
          <iframe
            src={KRALKI_BOOKING_URL}
            title="Időpontfoglalás - Botanic Beauty Hajszalon (Kralki)"
            className="block h-[calc(100dvh-10rem)] min-h-[640px] w-full rounded-2xl border-0"
          />
        </div>
      </main>

      <Footer />
    </>
  )
}

export default BookingPage
