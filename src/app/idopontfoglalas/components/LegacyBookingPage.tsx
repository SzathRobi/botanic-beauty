import 'react-day-picker/style.css'

import Image from 'next/image'
import { redirect } from 'next/navigation'

import { getBookingAvailability } from '@/actions/booking'
import { getSalon } from '@/actions/salon'
import { getSchedule } from '@/actions/schedule'
import Footer from '@/components/Footer'
import { HOME_ROUTE } from '@/constants/routes.constants'

import { SearchParamService } from '../types/searchParamService.type'
import { getServiceIdByName } from '../utils/getServiceIdByName.util'
import MultiStepForm from './MultiStepForm'

type LegacyBookingPageProps = {
  searchParams: Promise<{
    szolgaltatas: SearchParamService
  }>
}

const LegacyBookingPage = async ({ searchParams }: LegacyBookingPageProps) => {
  const isBookingAvailable = process.env.IS_BOOKING_AVAILABLE === 'true'
  const szolgaltatasSearchParam = (await searchParams).szolgaltatas

  if (!isBookingAvailable) {
    return redirect(HOME_ROUTE)
  }

  const [bookings, schedule, salon] = await Promise.all([
    getBookingAvailability(),
    getSchedule(),
    getSalon(),
  ])

  const serviceId = getServiceIdByName(szolgaltatasSearchParam)

  return (
    <>
      <section className="mb-0! flex min-h-screen flex-col items-center justify-start overflow-hidden px-2 pt-24 sm:px-0">
        <Image
          alt="Botanic Beauty Hajszalon növény"
          src="/leaves-vertical.png"
          width={508}
          height={1080}
          className="absolute left-0 top-0 -z-10 rotate-[25deg] object-cover"
        />

        <MultiStepForm
          schedule={schedule}
          bookings={bookings || []}
          serviceId={serviceId}
          openingHours={salon?.openingHours ?? []}
          specialOpeningHours={salon?.specialOpeningHours ?? []}
        />
      </section>

      <Footer />
    </>
  )
}

export default LegacyBookingPage
