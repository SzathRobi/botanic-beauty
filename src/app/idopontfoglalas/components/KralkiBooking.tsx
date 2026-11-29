import Script from 'next/script'

import BackgroundBlur from '@/components/BackgroundBlur'

const BOOKING_URL =
  'https://kralki.hu/foglalo/botanic-beauty-hajszalon?embed=1&embedTheme=dark&embedPanel=transparent'

export default function KralkiBooking() {
  return (
    <main className="px-2 pb-10 pt-24 sm:px-4">
      <BackgroundBlur className="mx-auto !max-w-4xl !p-0">
        <iframe
          src={BOOKING_URL}
          title="Időpontfoglalás - Botanic Beauty"
          height={820}
          className="block w-full border-0"
          data-kralki-booking=""
          data-kralki-scroll-offset="80"
        />
      </BackgroundBlur>
      <Script
        id="kralki-booking-embed"
        src="https://kralki.hu/booking-embed.js"
        strategy="afterInteractive"
      />
    </main>
  )
}
