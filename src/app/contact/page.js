
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import PageBanner from '@/components/shared/PageBanner';
import './contact.css';

export const metadata = {
  title: 'Contact Hill Tourism in Siliguri | Hill Tourism',
  description:
    'Contact to Enquire about tour packages, bus tickets, car rental  from Siliguri to Sikkim, Nepal, Bhutan, Guwahati, Shillong and other destinations. Confirm operators, fares and schedules with Hill Tourism.',
  alternates: {
    canonical: '/contact',
  },
};

const contactDetails = [
  {
    icon: '☎',
    label: 'Call us',
    value: '+91 99334 51775',
    href: 'tel:+919933451775',
  },
  {
    icon: '✉',
    label: 'Email us',
    value: 'hilltourismslg@gmail.com',
    href: 'mailto:hilltourismslg@gmail.com',
  },
];

const services = [
  'Bus Tickets',
  'Tour Packages',
  'Hotel Booking',
  'Flight Tickets',
  'Car Rental',
  'General Enquiry',
];

export default function ContactPage() {
  return (
    <main className="contact-page">
      <Navbar />

      <PageBanner
        title="Contact Us"
        subtitle="Planning a trip? Let's help you take the next step."
      />

      <section className="contact-section">
        <div className="contact-container">
          <div className="contact-intro">
            <span className="contact-eyebrow">WE'RE HERE TO HELP</span>
            <h2>
              Let's talk about your <span>next journey.</span>
            </h2>
            <p>
              Have questions about bus tickets, tour packages, hotels, or
              other travel services? Send us a message or contact our team
              directly.
            </p>

            <div className="contact-details">
              {contactDetails.map((detail) => (
                <a
                  className="contact-detail-card"
                  href={detail.href}
                  key={detail.label}
                >
                  <span className="contact-detail-icon" aria-hidden="true">
                    {detail.icon}
                  </span>

                  <span className="contact-detail-copy">
                    <span className="contact-detail-label">
                      {detail.label}
                    </span>
                    <strong>{detail.value}</strong>
                  </span>

                  <span className="contact-detail-arrow" aria-hidden="true">
                    →
                  </span>
                </a>
              ))}
            </div>

            <div className="contact-note">
              <span className="contact-note-mark" aria-hidden="true">i</span>
              <p>
                For bus ticket enquiries, please mention your destination
                and preferred travel date in your message.
              </p>
            </div>
          </div>

          <div className="contact-form-card">
            <div className="contact-form-heading">
              <span className="contact-eyebrow">GET IN TOUCH</span>
              <h2>Send us a message</h2>
              <p>Fill in your details and tell us how we can help.</p>
            </div>

            <form className="contact-form" action="/api/contact" method="POST">
              <div className="contact-field">
                <label htmlFor="contact-name">Your name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Enter your full name"
                  autoComplete="name"
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email">Email address</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-phone">
                  Phone number <span>(optional)</span>
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  autoComplete="tel"
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-service">What do you need help with?</label>
                <select
                  id="contact-service"
                  name="service"
                  defaultValue=""
                  required
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  {services.map((service) => (
                    <option value={service} key={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-message">Your message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  placeholder="Tell us about your travel plans..."
                  required
                />
              </div>

              <button className="contact-submit" type="submit">
                Send Message <span aria-hidden="true">→</span>
              </button>

              <p className="contact-form-footnote">
                We look forward to hearing from you.
              </p>
            </form>
          </div>
        </div>
      </section>

      <section className="contact-bottom">
        <div className="contact-bottom-inner">
          <div>
            <span className="contact-bottom-eyebrow">YOUR JOURNEY STARTS HERE</span>
            <h2>Not sure where to start?</h2>
            <p>Tell us where you want to go, and let's explore your options.</p>
          </div>

          <Link href="/bus-tickets" className="contact-bottom-btn">
            Explore Bus Tickets <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
