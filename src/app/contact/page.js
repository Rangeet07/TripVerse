
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import PageBanner from '@/components/shared/PageBanner'
import ContactPageClient from '@/components/contact/ContactPageClient'
import './contact.css'

export const metadata = {
  title: 'Contact Hill Tourism in Siliguri | Hill Tourism',
  description:
    'Contact Hill Tourism in Siliguri for tour packages, bus tickets, car rental, hotel bookings and travel enquiries to Sikkim, Nepal, Bhutan, Guwahati, Shillong and other destinations.',
  alternates: {
    canonical: '/contact'
  }
}

export default function ContactPage() {
  return (
    <main className="contact-page">
      <Navbar />

      <PageBanner
        title="Contact Us"
        subtitle="Planning a trip? Let's help you take the next step."
      />

      <ContactPageClient />

      <Footer />
    </main>
  )
}
