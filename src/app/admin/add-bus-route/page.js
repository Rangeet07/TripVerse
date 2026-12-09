
'use client'

import { useState } from 'react'
import imageCompression from 'browser-image-compression'
import './../admin.css'
import './add-bus-route.css'

const createRoute = () => ({
  name: '',
  boardingPoint: '',
  dropPoint: '',
  busType: '',
  operator: '',
  departureTime: '',
  fare: '',
  notes: ''
})

const initialForm = {
  destination: 'Kolkata',
  state: 'West Bengal',
  description: ''
}

export default function AddBusRoutePage() {
  const [formData, setFormData] = useState(initialForm)
  const [routes, setRoutes] = useState([createRoute()])
  const [images, setImages] = useState([])
  const [loading, setLoading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')

  const slug = formData.destination
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }))
  }

  const handleRouteChange = (index, event) => {
    const { name, value } = event.target

    setRoutes((previous) =>
      previous.map((route, routeIndex) =>
        routeIndex === index
          ? { ...route, [name]: value }
          : route
      )
    )
  }

  const addRoute = () => {
    setRoutes((previous) => [...previous, createRoute()])
  }

  const removeRoute = (index) => {
    setRoutes((previous) =>
      previous.filter((_, routeIndex) => routeIndex !== index)
    )
  }

  const handleImageChange = (event) => {
    const selectedImages = Array.from(event.target.files || [])

    setImages(selectedImages.slice(0, 5))
    setError('')

    if (selectedImages.length > 5) {
      setError('You can select a maximum of 5 images.')
    }

    // Allows selecting the same file again after changing the selection.
    event.target.value = ''
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    setLoading(true)
    setProgress(0)
    setSuccess('')
    setError('')

    try {
      if (!formData.destination.trim()) {
        throw new Error('Please enter a destination.')
      }

      if (!routes.length) {
        throw new Error('Please add at least one bus route.')
      }

      if (images.length > 5) {
        throw new Error('A maximum of 5 images is allowed.')
      }

      if (
        routes.some(
          (route) => !route.name.trim()
        )
      ) {
        throw new Error('Please enter a name for every route.')
      }

      // Step 1: Compress and upload selected images.
      const uploadedImages = []

      for (let index = 0; index < images.length; index++) {
        const compressedImage = await imageCompression(
          images[index],
          {
            maxSizeMB: 1,
            maxWidthOrHeight: 1600,
            useWebWorker: true
          }
        )

        const imageFormData = new FormData()
        imageFormData.append('image', compressedImage)

        const uploadResponse = await fetch('/api/upload', {
          method: 'POST',
          body: imageFormData
        })

        const uploadData = await uploadResponse.json()

        if (!uploadResponse.ok || !uploadData.success || !uploadData.imageUrl) {
          throw new Error(
            uploadData.message || `Image ${index + 1} failed to upload.`
          )
        }

        uploadedImages.push({
          url: uploadData.imageUrl,
          alt: `Bus service for ${formData.destination}`,
          caption: `Bus travel to ${formData.destination}`
        })

        setProgress(
          Math.round(((index + 1) / Math.max(images.length, 1)) * 80)
        )
      }

      // Step 2: Save the destination and route information.
      setProgress(90)

      const payload = {
        slug,
        destination: formData.destination.trim(),
        state: formData.state.trim(),
        description: formData.description.trim(),
        routes: routes.map((route) => ({
          name: route.name.trim(),
          boardingPoint: route.boardingPoint.trim(),
          dropPoint: route.dropPoint.trim(),
          busType: route.busType.trim(),
          operator: route.operator.trim(),
          departureTime: route.departureTime.trim(),
          fare: route.fare.trim(),
          notes: route.notes.trim()
        })),
        images: uploadedImages
      }

      const response = await fetch('/api/bus-routes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      })

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to save the bus routes.')
      }

      setProgress(100)
      setSuccess('Bus destination and routes added successfully.')
      setFormData(initialForm)
      setRoutes([createRoute()])
      setImages([])
    } catch (err) {
      console.error('Add bus route failed:', err)
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="bus-admin-page">
      <header className="bus-admin-heading">
        <span className="bus-admin-eyebrow">HILL TOURISM ADMIN</span>
        <h1>Add Bus Routes</h1>
        <p>
          Add a destination, manage its bus routes and upload gallery images.
        </p>
      </header>

      {success && (
        <div className="bus-admin-alert bus-admin-success" role="status">
          {success}
        </div>
      )}

      {error && (
        <div className="bus-admin-alert bus-admin-error" role="alert">
          {error}
        </div>
      )}

      <form className="bus-admin-form" onSubmit={handleSubmit}>
        <section className="bus-admin-panel">
          <div className="bus-admin-panel-heading">
            <span className="bus-admin-step">01</span>
            <div>
              <h2>Destination information</h2>
              <p>Enter the destination details shown on your website.</p>
            </div>
          </div>

          <div className="bus-admin-fields">
            <label className="bus-admin-field">
              <span>Destination name *</span>
              <input
                name="destination"
                value={formData.destination}
                onChange={handleChange}
                placeholder="e.g. Kolkata"
                required
              />
            </label>

            <label className="bus-admin-field">
              <span>State *</span>
              <input
                name="state"
                value={formData.state}
                onChange={handleChange}
                placeholder="e.g. West Bengal"
                required
              />
            </label>

            <label className="bus-admin-field bus-admin-full">
              <span>Page description *</span>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={4}
                placeholder="Describe the bus services available for this destination..."
                required
              />
            </label>

            <div className="bus-admin-field bus-admin-full">
              <span>Destination URL slug</span>
              <div className="bus-admin-slug">
                <span>/bus-tickets/</span>
                <strong>{slug || 'destination-name'}</strong>
              </div>
              <small>
                This is generated automatically from the destination name.
              </small>
            </div>
          </div>
        </section>

        <section className="bus-admin-panel">
          <div className="bus-admin-panel-heading bus-admin-routes-heading">
            <span className="bus-admin-step">02</span>
            <div>
              <h2>Bus route details</h2>
              <p>Add one or more routes for this destination.</p>
            </div>

            <button
              className="bus-admin-add-route"
              type="button"
              onClick={addRoute}
              disabled={loading}
            >
              + Add route
            </button>
          </div>

          <div className="bus-admin-route-list">
            {routes.map((route, index) => (
              <article className="bus-admin-route-card" key={index}>
                <div className="bus-admin-route-card-heading">
                  <h3>Route {String(index + 1).padStart(2, '0')}</h3>

                  {routes.length > 1 && (
                    <button
                      className="bus-admin-remove-route"
                      type="button"
                      onClick={() => removeRoute(index)}
                      disabled={loading}
                    >
                      Remove
                    </button>
                  )}
                </div>

                <div className="bus-admin-fields">
                  <label className="bus-admin-field bus-admin-full">
                    <span>Route name *</span>
                    <input
                      name="name"
                      value={route.name}
                      onChange={(event) => handleRouteChange(index, event)}
                      placeholder={`Siliguri to ${formData.destination || 'destination'}`}
                      required
                    />
                  </label>

                  <label className="bus-admin-field">
                    <span>Boarding point</span>
                    <input
                      name="boardingPoint"
                      value={route.boardingPoint}
                      onChange={(event) => handleRouteChange(index, event)}
                      placeholder="Boarding location"
                    />
                  </label>

                  <label className="bus-admin-field">
                    <span>Drop point</span>
                    <input
                      name="dropPoint"
                      value={route.dropPoint}
                      onChange={(event) => handleRouteChange(index, event)}
                      placeholder="Arrival location"
                    />
                  </label>

                  <label className="bus-admin-field">
                    <span>Bus type</span>
                    <input
                      name="busType"
                      value={route.busType}
                      onChange={(event) => handleRouteChange(index, event)}
                      placeholder="e.g. AC, Non-AC, Sleeper"
                    />
                  </label>

                  <label className="bus-admin-field">
                    <span>Operator</span>
                    <input
                      name="operator"
                      value={route.operator}
                      onChange={(event) => handleRouteChange(index, event)}
                      placeholder="Bus operator name"
                    />
                  </label>

                  <label className="bus-admin-field">
                    <span>Departure time</span>
                    <input
                      name="departureTime"
                      value={route.departureTime}
                      onChange={(event) => handleRouteChange(index, event)}
                      placeholder="e.g. 7:30 PM"
                    />
                  </label>

                  <label className="bus-admin-field">
                    <span>Fare</span>
                    <input
                      name="fare"
                      value={route.fare}
                      onChange={(event) => handleRouteChange(index, event)}
                      placeholder="e.g. From ₹800"
                    />
                  </label>

                  <label className="bus-admin-field bus-admin-full">
                    <span>Additional notes</span>
                    <textarea
                      name="notes"
                      value={route.notes}
                      onChange={(event) => handleRouteChange(index, event)}
                      rows={2}
                      placeholder="Availability, schedule confirmation or other details"
                    />
                  </label>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="bus-admin-panel">
          <div className="bus-admin-panel-heading">
            <span className="bus-admin-step">03</span>
            <div>
              <h2>Bus image gallery</h2>
              <p>Select up to 5 images. Images will be compressed before upload.</p>
            </div>
          </div>

          <label className="bus-admin-upload">
            <span className="bus-admin-upload-icon">↑</span>
            <strong>Choose bus images</strong>
            <span>JPG, PNG or WebP · Maximum 5 images</span>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleImageChange}
              disabled={loading}
            />
          </label>

          {images.length > 0 && (
            <div className="bus-admin-image-grid">
              {images.map((image, index) => (
                <div className="bus-admin-image-preview" key={`${image.name}-${index}`}>
                  <img
                    src={URL.createObjectURL(image)}
                    alt={`Selected bus image ${index + 1}`}
                  />
                  <span>{image.name}</span>
                  <button
                    type="button"
                    aria-label={`Remove ${image.name}`}
                    onClick={() =>
                      setImages((previous) =>
                        previous.filter((_, imageIndex) => imageIndex !== index)
                      )
                    }
                    disabled={loading}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        {loading && (
          <div className="bus-admin-progress" aria-live="polite">
            <div className="bus-admin-progress-top">
              <span>Saving bus route information...</span>
              <strong>{progress}%</strong>
            </div>
            <div
              className="bus-admin-progress-track"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress}
            >
              <div
                className="bus-admin-progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        <button
          className="bus-admin-submit"
          type="submit"
          disabled={loading}
        >
          {loading ? `Saving... ${progress}%` : 'Save Bus Destination'}
        </button>
      </form>
    </section>
  )
}
