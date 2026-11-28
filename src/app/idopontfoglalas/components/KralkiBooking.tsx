import type { ReactNode } from 'react'

const BOOKING_URL = 'https://kralki.hu/foglalo/botanic-beauty-hajszalon'

export default function KralkiBooking({ footer }: { footer: ReactNode }) {
  return (
    <div className="flex h-dvh flex-col pt-20">
      <main className="relative min-h-0 flex-1 bg-[#0F1E14]">
        <iframe
          src={BOOKING_URL}
          title="Időpontfoglalás - Botanic Beauty Hajszalon (Kralki)"
          className="absolute inset-0 block h-full w-full border-0"
        />
      </main>
      {footer}
    </div>
  )
}
