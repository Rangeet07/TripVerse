
'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  FaPhoneAlt,
  FaEnvelope,
  FaWhatsapp,
  FaArrowRight,
  FaBus,
  FaSuitcaseRolling,
  FaHotel,
  FaCar
} from 'react-icons/fa'

import FreeQuotePopup from '@/components/home/FreeQuotePopup'

const contactDetails = [
  {
    icon: FaPhoneAlt,
    label: 'Call us directly',
    value: '+91 99334 51775',
    href: 'tel:+919933451775'
  },
  {
    icon: FaEnvelope,
    label: 'Email our team',
    value: 'hilltourismslg@gmail.com',
    href: 'mailto:hilltourismslg@gmail.com'
  },
  {
    icon: FaWhatsapp,
    label: 'Chat on WhatsApp',
    value: 'Message us about your trip',
    href: 'https://wa.me/919933451775'
  }
]

const services = [
  {
    icon: FaBus,
    title: 'Bus Tickets',
    description: 'Routes, fares and travel schedules.',
    href: '/bus-tickets'
  },
  {
    icon: FaSuitcaseRolling,
    title: 'Tour Packages',
    description: 'Explore destinations and holiday plans.',
    href: '/tours'
  },
  {
    icon: FaHotel,
    title: 'Hotel Booking',
    description: 'Find accommodation for your journey.',
    href: '/destinations'
  },
  {
    icon: FaCar,
    title: 'Car Rental',
    description: 'Ask us about local and outstation travel.',
    href: '/contact'
  }
]

export default function ContactPageClient() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false)

  return (
    <>
      <section className="contact-section">
        <div className="contact-container">
          <div className="contact-intro">
            <span className="contact-eyebrow">
              WE&apos;RE HERE TO HELP
            </span>

            <h2>
              Let&apos;s talk about your{' '}
              <span>next journey.</span>
            </h2>

            <p>
              Need help with bus tickets, tour packages, hotels or
              transport? Talk to our team directly or request a free
              travel quote to get started.
            </p>

            <div className="contact-details">
              {contactDetails.map((detail) => {
                const Icon = detail.icon

                return (
                  <a
                    className="contact-detail-card"
                    href={detail.href}
                    key={detail.label}
                    target={
                      detail.href.startsWith('https://')
                        ? '_blank'
                        : undefined
                    }
                    rel={
                      detail.href.startsWith('https://')
                        ? 'noopener noreferrer'
                        : undefined
                    }
                  >
                    <span
                      className="contact-detail-icon"
                      aria-hidden="true"
                    >
                      <Icon />
                    </span>

                    <span className="contact-detail-copy">
                      <span className="contact-detail-label">
                        {detail.label}
                      </span>
                      <strong>{detail.value}</strong>
                    </span>

                    <span
                      className="contact-detail-arrow"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </a>
                )
              })}
            </div>

            <div className="contact-note">
              <span
                className="contact-note-mark"
                aria-hidden="true"
              >
                i
              </span>
              <p>
                For bus enquiries, keep your destination, preferred
                travel date and passenger count ready.
              </p>
            </div>

            <button
              type="button"
              className="contact-quote-btn"
              onClick={() => setIsQuoteOpen(true)}
            >
              Request a Free Quote
              <FaArrowRight aria-hidden="true" />
            </button>
          </div>

          <div className="contact-services-card">
            <span className="contact-eyebrow">
              HOW CAN WE HELP?
            </span>

            <h2>Travel services, made simpler.</h2>

            <p className="contact-services-intro">
              Choose a service to explore your options, or ask our
              team for personalised assistance.
            </p>

            <div className="contact-services-list">
              {services.map((service) => {
                const Icon = service.icon

                return (
                  <Link
                    href={service.href}
                    className="contact-service-item"
                    key={service.title}
                  >
                    <span className="contact-service-icon">
                      <Icon aria-hidden="true" />
                    </span>

                    <span className="contact-service-copy">
                      <strong>{service.title}</strong>
                      <span>{service.description}</span>
                    </span>

                    <FaArrowRight
                      className="contact-service-arrow"
                      aria-hidden="true"
                    />
                  </Link>
                )
              })}
            </div>

            <div className="contact-services-bottom">
              Have a specific travel plan in mind?
              <button
                type="button"
                onClick={() => setIsQuoteOpen(true)}
              >
                Tell us about it →
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-bottom">
        <div className="contact-bottom-inner">
          <div>
            <span className="contact-bottom-eyebrow">
              YOUR JOURNEY STARTS HERE
            </span>
            <h2>Ready to plan your next trip?</h2>
            <p>
              Share your destination and preferences. We&apos;ll help
              you explore the available options.
            </p>
          </div>

          <button
            type="button"
            className="contact-bottom-btn"
            onClick={() => setIsQuoteOpen(true)}
          >
            Get My Free Quote <span aria-hidden="true">→</span>
          </button>
        </div>
      </section>

      <FreeQuotePopup
        open={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
      />
    </>
  )
}
