
import Image from 'next/image'
import './loading.css'

export default function Loading() {
  return (
    <div className="page-loader">
      <div className="loader-logo">
        <Image
          src="/hilltourism-logo.webp"
          alt="Hill Tourism"
          width={220}
          height={100}
          priority
          className="loader-logo-image"
        />
      </div>

      <div className="loader-line" />

      <p>Preparing your next adventure...</p>
    </div>
  )
}
