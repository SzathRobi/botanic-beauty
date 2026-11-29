import Script from 'next/script'

const BOOKING_URL =
  'https://kralki.hu/foglalo/botanic-beauty-hajszalon?embed=1&amp;embedTheme=dark&amp;embedPanel=transparent'

export default function KralkiBooking() {
  return (
    <main className="pt-20">
      <iframe
        src={BOOKING_URL}
        title="Időpontfoglalás - Botanic Beauty"
        height={820}
        className="block w-full border-0"
        data-kralki-booking=""
        data-kralki-scroll-offset="80"
      />
      <Script
        id="kralki-booking-embed"
        src="https://kralki.hu/booking-embed.js"
        strategy="afterInteractive"
      />
    </main>
  )
}
