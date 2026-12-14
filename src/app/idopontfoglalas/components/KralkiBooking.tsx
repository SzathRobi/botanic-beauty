import { Leaf } from 'lucide-react'

import BackgroundBlur from '@/components/BackgroundBlur'

import styles from './KralkiBooking.module.css'

const KRALKI_ORIGIN = 'https://kralki.hu'
const BOOKING_URL = `${KRALKI_ORIGIN}/foglalo/botanic-beauty-hajszalon?embed=1&embedTheme=dark&embedPanel=transparent`

const SERVICE_PLACEHOLDERS = [
  'w-4/5',
  'w-3/4',
  'w-2/3',
  'w-4/5',
  'w-1/2',
  'w-3/4',
]

function BookingSkeleton() {
  return (
    <div className={styles.skeleton}>
      <div className="mx-auto max-w-3xl px-4 pt-6 sm:px-8 sm:pt-8">
        <p
          role="status"
          className="mb-5 flex items-center justify-center gap-2 text-sm text-emerald-100/80"
        >
          <Leaf
            aria-hidden="true"
            className={`${styles.leaf} size-4 text-emerald-400`}
          />
          Foglaló betöltése…
        </p>

        <div aria-hidden="true" className="motion-safe:animate-pulse">
          <div className="mx-auto mb-7 grid max-w-md grid-cols-5 gap-2">
            {[1, 2, 3, 4, 5].map((step) => (
              <div key={step} className="flex flex-col items-center gap-2">
                <span className="size-8 rounded-full border border-emerald-200/20 bg-emerald-200/10" />
                <span className="h-2 w-full max-w-14 rounded-full bg-white/10" />
              </div>
            ))}
          </div>

          <div className="mb-5 h-16 rounded-lg border border-emerald-200/10 bg-emerald-200/5" />

          <div className="space-y-3">
            {SERVICE_PLACEHOLDERS.map((width, index) => (
              <div
                key={index}
                className="flex min-h-[50px] items-center gap-3 rounded-lg border border-white/10 bg-white/[0.03] px-3 sm:px-4"
              >
                <span className="min-w-0 flex-1">
                  <span
                    className={`block h-3 rounded-full bg-white/10 ${width}`}
                  />
                </span>
                <span className="h-2.5 w-8 shrink-0 rounded-full bg-white/10 sm:w-12" />
                <span className="h-2.5 w-10 shrink-0 rounded-full bg-emerald-200/10 sm:w-14" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function KralkiBooking() {
  return (
    <main className="px-2 pb-10 pt-24 sm:px-4">
      <link rel="preconnect" href={KRALKI_ORIGIN} />
      <script async src={`${KRALKI_ORIGIN}/booking-embed.js`} />
      <BackgroundBlur className="relative mx-auto !max-w-4xl !p-0">
        <iframe
          src={BOOKING_URL}
          title="Időpontfoglalás - Botanic Beauty"
          height={820}
          className={`${styles.frame} block w-full border-0`}
          data-kralki-booking=""
          data-kralki-scroll-offset="80"
        />
        <BookingSkeleton />
      </BackgroundBlur>
    </main>
  )
}
