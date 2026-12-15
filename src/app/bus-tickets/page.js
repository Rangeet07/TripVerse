
import Link from 'next/link';
import './bus-tickets.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';


export const metadata = {
  title: 'Bus Tickets from Siliguri | Hill Tourism',
  description:
    'Enquire about bus services from Siliguri to Kolkata, Guwahati, Shillong and other destinations. Confirm operators, fares and schedules with Hill Tourism.',
  alternates: {
    canonical: '/bus-tickets',
  },
};

const destinations = [
{
  name: 'Kolkata',
  state: 'West Bengal',
  slug: 'kolkata',
  description: 'Bus travel to the capital city and surrounding areas.'
},
{
  name: 'Guwahati',
  state: 'Assam',
  slug: 'guwahati',
  description: 'Travel options to Assam’s major transport hub.'
},
  {
    name: 'Tezpur',
    state: 'Assam',
    description: 'Explore bus connections to central Assam.',
  },
  {
    name: 'Shillong',
    state: 'Meghalaya',
    description: 'Plan your journey to the scenic hill city.',
  },
  {
    name: 'Shilapathar',
    state: 'Assam',
    description: 'Ask about connections to the Upper Assam region.',
  },
  {
    name: 'Patna',
    state: 'Bihar',
    description: 'Explore travel options to Bihar’s capital.',
  },
  {
    name: 'Ranchi',
    state: 'Jharkhand',
    description: 'Plan your trip to Jharkhand’s capital.',
  },
  {
    name: 'Durgapur',
    state: 'West Bengal',
    description: 'Bus travel options to the industrial city.',
  },
  {
    name: 'Asansol',
    state: 'West Bengal',
    description: 'Explore connections to western West Bengal.',
  },
];

const faqs = [
  {
    question: 'How can I book a bus ticket from Siliguri?',
    answer:
      'Contact our team with your destination, preferred travel date, and number of passengers. We can help you enquire about available bus options.',
  },
  {
    question: 'Do you provide tickets to cities outside this list?',
    answer:
      'You can contact us to enquire about other destinations and available travel options.',
  },
  {
    question: 'What details should I provide when enquiring?',
    answer:
      'Please share your destination, travel date, passenger count, and a contact number so our team can assist you.',
  },
  {
    question: 'Are buses available every day?',
    answer:
      'We offer daily bus ticket enquiry services for the destinations we cover. Actual departure schedules and seat availability must be confirmed before booking.',
  },
];

export default function BusTicketsPage() {
  return (
    <main className="bus-page">
        <Navbar/>
      <section className="bus-page-hero">
        <div className="bus-page-hero-inner">
          <div className="bus-page-copy">
            <span className="bus-page-eyebrow">
              TRAVEL SMART WITH TRAVELGO
            </span>

            <h1>
              Daily Bus Tickets
              <br />
              from <span>Siliguri</span>
            </h1>

            <p>
              Planning a trip across eastern and northeastern India?
              Explore bus ticket options to Kolkata, Guwahati, Shillong,
              Patna, Ranchi, and more.
            </p>

            <div className="bus-page-actions">
              <Link href="/contact" className="bus-page-btn">
                Enquire About Tickets <span aria-hidden="true">→</span>
              </Link>

              <a href="#bus-routes" className="bus-page-secondary-btn">
                Explore Routes
              </a>
            </div>

            <div className="bus-page-trust">
              <span>✓ Personal booking assistance</span>
              <span>✓ Multiple destinations</span>
            </div>
          </div>

          <div className="bus-hero-card">
            <div className="bus-hero-card-top">
              <span className="bus-hero-card-label">YOUR NEXT JOURNEY</span>
              <span className="bus-hero-badge">BUS TRAVEL</span>
            </div>

            <div className="bus-journey-point">
              <span className="bus-journey-dot" />
              <div>
                <small>START YOUR JOURNEY</small>
                <h2>Siliguri</h2>
              </div>
            </div>

            <div className="bus-journey-line">
              <span>Multiple destinations</span>
            </div>

            <div className="bus-journey-point">
              <span className="bus-journey-dot bus-journey-dot-end" />
              <div>
                <small>WHERE TO NEXT?</small>
                <h2>Your destination</h2>
              </div>
            </div>

            <Link href="#bus-routes" className="bus-hero-card-link">
              Find your route <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="bus-page-highlights">
        <div>
          <strong>9+</strong>
          <span>Featured destinations</span>
        </div>
        <div>
          <strong>Daily</strong>
          <span>Ticket enquiries</span>
        </div>
        <div>
          <strong>Easy</strong>
          <span>Booking assistance</span>
        </div>
      </section>

      <section className="bus-page-routes" id="bus-routes">
        <div className="bus-page-section-heading">
          <span className="bus-page-eyebrow">CHOOSE YOUR DESTINATION</span>
          <h2>Where would you like to go?</h2>
          <p>
            Explore popular destinations from Siliguri. Contact us to
            confirm the route, departure schedule, fare, and seat availability.
          </p>
        </div>

        <div className="bus-page-route-grid">
          {destinations.map((destination, index) => (
            <article className="bus-page-route-card" key={destination.name}>
              <div className="bus-page-route-card-top">
                <span className="bus-page-route-number">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="bus-page-route-icon" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    width="24"
                    height="24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="4" y="3" width="16" height="15" rx="3" />
                    <path d="M4 11h16M8 7h.01M16 7h.01M8 14h.01M16 14h.01M7 21l2-3m8 3-2-3" />
                  </svg>
                </span>
              </div>

              <span className="bus-page-route-state">
                {destination.state}
              </span>

              <h3>
                {destination.slug ? (
                  <Link
                    href={`/bus-tickets/${destination.slug}`}
                    className="bus-destination-title-link"
                  >
                    {destination.name}
                  </Link>
                ) : (
                  destination.name
                )}
              </h3>
              <p>{destination.description}</p>
                  {destination.slug && (
                  <Link
                    href={`/bus-tickets/${destination.slug}`}
                    className="bus-destination-details-link"
                  >
                    View buses and routes <span aria-hidden="true">→</span>
                  </Link>
                )}
              <Link
                href={`/contact?service=bus&destination=${encodeURIComponent(
                  destination.name
                )}`}
                className="bus-page-route-link"
              >
                Enquire now <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>

        <div className="bus-page-other-route">
          <div>
            <span className="bus-page-eyebrow">LOOKING FOR ANOTHER ROUTE?</span>
            <h3>Your destination may be just a message away.</h3>
            <p>
              Ask us about additional destinations, travel dates, and
              available services from Siliguri.
            </p>
          </div>

          <Link href="/contact" className="bus-page-btn">
            Contact HillTourism <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className="bus-page-how">
        <div className="bus-page-section-heading">
          <span className="bus-page-eyebrow">SIMPLE AND CONVENIENT</span>
          <h2>How to enquire about tickets</h2>
        </div>

        <div className="bus-page-steps">
          <article>
            <span>01</span>
            <h3>Choose your destination</h3>
            <p>Select your preferred destination from Siliguri.</p>
          </article>

          <article>
            <span>02</span>
            <h3>Contact our team</h3>
            <p>Share your travel date and passenger details.</p>
          </article>

          <article>
            <span>03</span>
            <h3>Confirm your journey</h3>
            <p>Confirm the fare, departure time, and seats before booking.</p>
          </article>
        </div>
      </section>

      <section className="bus-page-faq">
        <div className="bus-page-section-heading">
          <span className="bus-page-eyebrow">NEED TO KNOW MORE?</span>
          <h2>Bus ticket FAQs</h2>
        </div>

        <div className="bus-page-faq-list">
          {faqs.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="bus-page-cta">
        <span className="bus-page-eyebrow">LET'S PLAN YOUR JOURNEY</span>
        <h2>Ready to travel from Siliguri?</h2>
        <p>
          Tell us where you want to go, and our team can help you enquire
          about your bus ticket.
        </p>
        <Link href="/contact" className="bus-page-btn bus-page-btn-light">
          Get in Touch <span aria-hidden="true">→</span>
        </Link>
      </section>
      <Footer/>
    </main>
  );
}
