export const dynamic = 'force-dynamic'

import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import PageBanner from '@/components/shared/PageBanner'
import FeaturedTours from '@/components/home/FeaturedTours'
import ToursList from '@/components/tours/ToursList'

export const metadata = {
  title: 'Vacations and tour packages from Siliguri | Hill Tourism',
  description:
    'Enquire about tour packages from Siliguri to Sikkim, Nepal, Bhutan, Guwahati, Shillong and other destinations. Confirm operators, fares and schedules with Hill Tourism.',
  alternates: {
    canonical: '/tours',
  },
};


export default function ToursPage() {

  return (
    <main>

      <Navbar />

      <PageBanner
        title="Explore Tours"
        subtitle="Discover unforgettable travel experiences across the globe."
      />

      <section className="tours-wrapper">

        <ToursList />

      </section>

      <Footer />

    </main>
  )
}