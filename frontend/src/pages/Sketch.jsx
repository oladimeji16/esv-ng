import { useState } from 'react'
import Button from '../components/Button'

export default function Sketch() {
  const [form, setForm] = useState({
    customerName: '',
    contact: '',
    occasion: '',
    budgetRange: '',
    fabricPreference: '',
    bust: '',
    waist: '',
    hip: '',
    height: '',
    notes: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState(null)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setError(null)

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/bespoke-requests`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: form.customerName,
          contact: form.contact,
          occasion: form.occasion,
          budgetRange: form.budgetRange,
          fabricPreference: form.fabricPreference,
          measurements: {
            bust: form.bust,
            waist: form.waist,
            hip: form.hip,
            height: form.height,
          },
          referenceImages: [], // image upload comes later
        }),
      })

      if (!res.ok) throw new Error('Failed to submit request')

      setSubmitted(true)
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <main className="flex-1 flex flex-col items-center justify-center gap-4 bg-ivory px-8 text-center">
        <h1 className="font-serif text-3xl text-charcoal-text">Thank you</h1>
        <p className="font-sans text-charcoal-text/70 max-w-md">
          Your sketch request has been received. Mariam's studio will reach out to you directly
          within 2–3 business days to begin the conversation.
        </p>
      </main>
    )
  }

  return (
    <main className="flex-1 bg-ivory px-8 py-16">
      <div className="max-w-2xl mx-auto">
        <h1 className="font-serif text-4xl text-charcoal-text mb-3 text-center">Submit a Sketch</h1>
        <p className="font-sans text-charcoal-text/60 text-center mb-12">
          Have an idea in mind? Tell us about the piece you're imagining, and we'll begin the
          conversation from there.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div>
            <label className="font-sans text-sm text-charcoal-text/70 block mb-1">Full Name</label>
            <input
              type="text"
              name="customerName"
              required
              value={form.customerName}
              onChange={handleChange}
              className="w-full border border-charcoal-text/20 px-4 py-2 font-sans text-charcoal-text focus:outline-none focus:border-burgundy"
            />
          </div>

          <div>
            <label className="font-sans text-sm text-charcoal-text/70 block mb-1">
              Email or WhatsApp Number
            </label>
            <input
              type="text"
              name="contact"
              required
              value={form.contact}
              onChange={handleChange}
              className="w-full border border-charcoal-text/20 px-4 py-2 font-sans text-charcoal-text focus:outline-none focus:border-burgundy"
            />
          </div>

          <div>
            <label className="font-sans text-sm text-charcoal-text/70 block mb-1">Occasion</label>
            <input
              type="text"
              name="occasion"
              placeholder="e.g. wedding, red carpet, everyday wear"
              required
              value={form.occasion}
              onChange={handleChange}
              className="w-full border border-charcoal-text/20 px-4 py-2 font-sans text-charcoal-text focus:outline-none focus:border-burgundy"
            />
          </div>

          <div>
            <label className="font-sans text-sm text-charcoal-text/70 block mb-1">Budget Range</label>
            <select
              name="budgetRange"
              required
              value={form.budgetRange}
              onChange={handleChange}
              className="w-full border border-charcoal-text/20 px-4 py-2 font-sans text-charcoal-text focus:outline-none focus:border-burgundy bg-ivory"
            >
              <option value="">Select a range</option>
              <option value="under_150k">Under ₦150,000</option>
              <option value="150k_300k">₦150,000 – ₦300,000</option>
              <option value="300k_500k">₦300,000 – ₦500,000</option>
              <option value="500k_plus">₦500,000+</option>
            </select>
          </div>

          <div>
            <label className="font-sans text-sm text-charcoal-text/70 block mb-1">
              Fabric Preference (optional)
            </label>
            <input
              type="text"
              name="fabricPreference"
              placeholder="e.g. silk, Italian crepe, no preference"
              value={form.fabricPreference}
              onChange={handleChange}
              className="w-full border border-charcoal-text/20 px-4 py-2 font-sans text-charcoal-text focus:outline-none focus:border-burgundy"
            />
          </div>

          <div>
            <p className="font-sans text-sm uppercase tracking-wide text-charcoal-text mb-3">
              Measurements (cm) — estimate is fine
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="font-sans text-sm text-charcoal-text/70 block mb-1">Bust</label>
                <input
                  type="text"
                  name="bust"
                  value={form.bust}
                  onChange={handleChange}
                  className="w-full border border-charcoal-text/20 px-4 py-2 font-sans text-charcoal-text focus:outline-none focus:border-burgundy"
                />
              </div>
              <div>
                <label className="font-sans text-sm text-charcoal-text/70 block mb-1">Waist</label>
                <input
                  type="text"
                  name="waist"
                  value={form.waist}
                  onChange={handleChange}
                  className="w-full border border-charcoal-text/20 px-4 py-2 font-sans text-charcoal-text focus:outline-none focus:border-burgundy"
                />
              </div>
              <div>
                <label className="font-sans text-sm text-charcoal-text/70 block mb-1">Hip</label>
                <input
                  type="text"
                  name="hip"
                  value={form.hip}
                  onChange={handleChange}
                  className="w-full border border-charcoal-text/20 px-4 py-2 font-sans text-charcoal-text focus:outline-none focus:border-burgundy"
                />
              </div>
              <div>
                <label className="font-sans text-sm text-charcoal-text/70 block mb-1">Height</label>
                <input
                  type="text"
                  name="height"
                  value={form.height}
                  onChange={handleChange}
                  className="w-full border border-charcoal-text/20 px-4 py-2 font-sans text-charcoal-text focus:outline-none focus:border-burgundy"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="font-sans text-sm text-charcoal-text/70 block mb-1">
              Anything else you'd like us to know?
            </label>
            <textarea
              name="notes"
              rows={4}
              value={form.notes}
              onChange={handleChange}
              className="w-full border border-charcoal-text/20 px-4 py-2 font-sans text-charcoal-text focus:outline-none focus:border-burgundy resize-none"
            />
          </div>

          <p className="font-sans text-xs text-charcoal-text/50">
            Sketch or reference image upload will be available soon — for now, feel free to
            describe your idea in the notes above, or send sketches directly via WhatsApp once
            we're in touch.
          </p>

          {error && <p className="font-sans text-sm text-burgundy">{error}</p>}

          <Button type="submit" variant="primary" disabled={submitting}>
            {submitting ? 'Submitting...' : 'Submit Request'}
          </Button>
        </form>
      </div>
    </main>
  )
}