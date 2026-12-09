
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import PageBanner from '@/components/shared/PageBanner';
import './about.css';

const services = [
  {
    number: '01',
    icon: '✈',
    title: 'Flight Tickets',
    description:
      'Get assistance with flight enquiries and planning your next journey.',
  },
  {
    number: '02',
    icon: '▣',
    title: 'Bus Tickets',
    description:
      'Enquire about daily bus travel from Siliguri to major cities and destinations.',
  },
  {
    number: '03',
    icon: '⌂',
    title: 'Hotel Booking',
    description:
      'Find accommodation options to make your travel experience more comfortable.',
  },
  {
    number: '04',
    icon: '◎',
    title: 'Tour Packages',
    description:
      'Explore travel packages for discovering new places and memorable experiences.',
  },
  {
    number: '05',
    icon: '↗',
    title: 'Car Rental',
    description:
      'Enquire about transport options for your trips and local travel needs.',
  },
];

const benefits = [
  {
    title: 'Travel planning made easier',
    description:
      'Explore different travel services in one place, from tickets to accommodation and tour packages.',
  },
  {
    title: 'A range of travel options',
    description:
      'Choose the services that suit your destination, travel plans, and preferences.',
  },
  {
    title: 'Personal enquiry assistance',
    description:
      'Contact our team to discuss your requirements and enquire about available options.',
  },
];

export default function AboutPage() {
  return (
    <main className="about-page">
      <Navbar />

      <PageBanner
        title="About HillTourism"
        subtitle="Helping you plan journeys, discover destinations, and travel with confidence."
      />

      <section className="about-intro">
        <div className="about-container about-intro-grid">
          <div className="about-intro-heading">
            <span className="about-eyebrow">GET TO KNOW US</span>
            <h2>
              Every journey starts with a <span>good plan.</span>
            </h2>
          </div>

          <div className="about-intro-copy">
            <p>
              HillTourism is a travel service platform based around making
              travel planning simpler. Whether you are planning a holiday,
              looking for a hotel, arranging transport, or enquiring about
              tickets, we help you explore your options in one place.
            </p>
            <p>
              From bus ticket enquiries connecting Siliguri with cities
              across eastern and northeastern India to tour packages and
              other travel services, our aim is to help you take the next
              step in your journey.
            </p>

            <Link href="/contact" className="about-text-link">
              Talk to our team <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="about-services">
        <div className="about-container">
          <div className="about-section-heading">
            <span className="about-eyebrow">WHAT WE OFFER</span>
            <h2>Travel services for your next journey</h2>
            <p>
              Explore our services and find the travel assistance you need.
            </p>
          </div>

          <div className="about-service-grid">
            {services.map((service) => (
              <article className="about-service-card" key={service.number}>
                <div className="about-service-top">
                  <span className="about-service-icon" aria-hidden="true">
                    {service.icon}
                  </span>
                  <span className="about-service-number">
                    {service.number}
                  </span>
                </div>

                <h3>{service.title}</h3>
                <p>{service.description}</p>

                <Link
                  href={
                    service.title === 'Bus Tickets'
                      ? '/bus-tickets'
                      : '/contact'
                  }
                  className="about-service-link"
                >
                  Explore service <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-approach">
        <div className="about-container about-approach-grid">
          <div className="about-approach-heading">
            <span className="about-eyebrow">WHY HILLTOURISM</span>
            <h2>A simpler way to plan your travel.</h2>
            <p>
              We bring together different travel services so you can start
              organising your journey with greater clarity.
            </p>

            <Link href="/contact" className="about-primary-btn">
              Plan Your Journey <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="about-benefit-list">
            {benefits.map((benefit, index) => (
              <article className="about-benefit" key={benefit.title}>
                <span className="about-benefit-number">
                  0{index + 1}
                </span>
                <div>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-cta">
        <div className="about-container about-cta-inner">
          <div>
            <span className="about-cta-eyebrow">YOUR NEXT ADVENTURE AWAITS</span>
            <h2>Where would you like to go next?</h2>
            <p>
              Tell us about your travel plans and get in touch with
              HillTourism to enquire about our services.
            </p>
          </div>

          <Link href="/contact" className="about-cta-btn">
            Contact Us <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
