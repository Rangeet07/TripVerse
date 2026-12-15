
'use client'

export default function DeleteFreeQuoteButton({ id }) {
  const handleDelete = async () => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this free quote enquiry? This action cannot be undone.'
    )

    if (!confirmed) return

    try {
      const response = await fetch(`/api/free-quote?id=${encodeURIComponent(id)}`, {
        method: 'DELETE'
      })

      const data = await response.json()

      if (!response.ok || !data.success) {
        alert(data.message || 'Unable to delete this enquiry.')
        return
      }

      window.location.reload()
    } catch (error) {
      console.error('Delete free quote failed:', error)
      alert('Something went wrong. Please try again.')
    }
  }

  return (
    <button
      type="button"
      className="delete-btn"
      onClick={handleDelete}
    >
      Delete Enquiry
    </button>
  )
}
