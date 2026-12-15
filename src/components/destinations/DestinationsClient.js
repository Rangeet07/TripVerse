
'use client'

import { useEffect, useState } from 'react'

import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import PageBanner from '@/components/shared/PageBanner'
import DestinationCard from '@/components/destinations/DestinationCard'

import '@/app/destinations/destinations.css'

export default function DestinationsClient() {
  const [destinations, setDestinations] = useState([])

  useEffect(() => {
    const fetchDestinations = async () => {
      try {
        const res = await fetch('/api/destinations')

        if (!res.ok) {
          throw new Error('Failed to fetch destinations')
        }

        const data = await res.json()
        setDestinations(data.destinations || [])
      } catch (error) {
        console.error('Error fetching destinations:', error)
      }
    }

    fetchDestinations()
  }, [])

  return (
    <main>
      <Navbar />

      <PageBanner
        title="Top Destinations"
        subtitle="Explore breathtaking travel destinations around the world."
      />

      <section className="destinations-section">
        <div className="container">
          <div className="destinations-grid">
            {destinations.map((destination) => (
              <DestinationCard
                key={destination._id}
                destination={destination}
              />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
