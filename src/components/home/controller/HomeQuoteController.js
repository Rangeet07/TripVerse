
'use client'

import { useState } from 'react'
import Hero from '@/components/home/Hero'
import FreeQuotePopup from '@/components/home/FreeQuotePopup'

export default function HomeQuoteController({ destinations = [] }) {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false)

  return (
    <>
      <Hero onContactClick={() => setIsQuoteOpen(true)} />

      <FreeQuotePopup
        destinations={destinations}
        open={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
      />
    </>
  )
}
