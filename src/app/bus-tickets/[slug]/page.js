
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import connectDB from '@/lib/mongodb'
import BusRoute from '@/models/BusRoute'
import './destination-bus.css'

export const dynamic = 'force-dynamic'

export default async function DestinationBusPage({ params }) {
  const { slug } = await params

  await connectDB()

  const destination = await BusRoute.findOne({ slug })
    .lean()

  if (!destination) notFound()

  const routes = destination.routes || []
  const images = destination.images || []

  return (
    <main className="destination-bus-page">
      <Navbar />

      <section className={`destination-bus-hero destination-${destination.slug}`}>
        <div className="destination-bus-hero-inner">
          <span className="destination-bus-eyebrow">
            HILL TOURISM · BUS TICKET ENQUIRIES
          </span>

          <h1>
            Travel Partners from Siliguri to{' '}
            <span>{destination.destination}</span>
          </h1>

          <p>
            {destination.description ||
              `Explore bus routes from Siliguri to ${destination.destination}. Contact Hill Tourism to confirm schedules, fares and seat availability.`}
          </p>

          <div className="destination-bus-actions">
            <Link
              href={`/contact?service=bus&destination=${encodeURIComponent(destination.destination)}`}
              className="destination-bus-btn"
            >
              Enquire About Tickets <span>→</span>
            </Link>

            <a href="#destination-routes" className="destination-bus-outline-btn">
              View Routes
            </a>
          </div>
        </div>
      </section>

      <section className="destination-bus-content">
        <div className="destination-bus-heading">
          <span className="destination-bus-eyebrow">PLAN YOUR JOURNEY</span>
          <h2>Partner Busses to {destination.destination}</h2>
          <p>
            Check the listed routes and contact our team to confirm
            the details before making travel plans.
          </p>
        </div>

        <div className="destination-bus-route-list" id="destination-routes">
          {routes.length ? (
            routes.map((route, index) => (
              <article className="destination-bus-route" key={`${route.name}-${index}`}>
                <div className="destination-bus-route-number">
                  {String(index + 1).padStart(2, '0')}
                </div>

                <div className="destination-bus-route-main">
                  <h3>{route.name}</h3>

                  <div className="destination-bus-route-details">
                    {route.boardingPoint && (
                      <p><strong>Boarding:</strong> {route.boardingPoint}</p>
                    )}
                    {route.dropPoint && (
                      <p><strong>Drop:</strong> {route.dropPoint}</p>
                    )}
                    {route.busType && (
                      <p><strong>Bus type:</strong> {route.busType}</p>
                    )}
                    {route.operator && (
                      <p><strong>Operator:</strong> {route.operator}</p>
                    )}
                    {route.departureTime && (
                      <p><strong>Departure:</strong> {route.departureTime}</p>
                    )}
                    {route.fare && (
                      <p><strong>Fare:</strong> {route.fare}</p>
                    )}
                    {route.notes && <p>{route.notes}</p>}
                  </div>
                </div>

                <Link
                  href={`/contact?service=bus&destination=${encodeURIComponent(destination.destination)}&route=${encodeURIComponent(route.name)}`}
                  className="destination-bus-enquire"
                >
                  Enquire <span>→</span>
                </Link>
              </article>
            ))
          ) : (
            <div className="destination-bus-empty">
              <h3>Ask us about available routes</h3>
              <p>
                Route details are being updated. Contact Hill Tourism
                to enquire about travel to {destination.destination}.
              </p>
              <Link
                href={`/contact?service=bus&destination=${encodeURIComponent(destination.destination)}`}
                className="destination-bus-btn"
              >
                Contact Us →
              </Link>
            </div>
          )}
        </div>

        <div className="destination-bus-heading destination-gallery-heading">
          <span className="destination-bus-eyebrow">BUS GALLERY</span>
          <h2>Buses and travel</h2>
          <p>
            Browse the bus photos added for this destination.
          </p>
        </div>

        {images.length ? (
          <div className="destination-bus-gallery">
            {images.map((image, index) => (
              <figure key={`${image.url}-${index}`}>
                <img
                  src={image.url}
                  alt={image.alt || `Bus serving ${destination.destination}`}
                  loading="lazy"
                />
                {image.caption && <figcaption>{image.caption}</figcaption>}
              </figure>
            ))}
          </div>
        ) : (
          <div className="destination-bus-empty">
            <p>
              Bus photos for {destination.destination} will appear here
              when they are added.
            </p>
          </div>
        )}

        <div className="destination-bus-bottom-cta">
          <div>
            <h2>Planning a trip to {destination.destination}?</h2>
            <p>
              Tell us your travel date and preferred route.
              We’ll help you enquire about available options.
            </p>
          </div>

          <Link
            href={`/contact?service=bus&destination=${encodeURIComponent(destination.destination)}`}
            className="destination-bus-btn destination-bus-btn-light"
          >
            Enquire Now →
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
