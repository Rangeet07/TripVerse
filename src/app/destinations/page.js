
import DestinationsClient from '@/components/destinations/DestinationsClient'
import './destinations.css'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'Travel Destinations near Siliguri | Hill Tourism',
  description:
    'Enquire about tour packages from Siliguri to Sikkim, Nepal, Bhutan, Guwahati, Shillong and other destinations. Confirm operators, fares and schedules with Hill Tourism.',
  alternates: {
    canonical: '/destinations',
  },
}

export default function DestinationsPage() {
  return <DestinationsClient />
}
