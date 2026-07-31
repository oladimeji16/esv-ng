import { useState } from 'react'
import Button from '../components/Button'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitting(true)

    // No backend endpoint for general contact messages yet —
    // this is a placeholder submission until we wire one up.
    console.log('Contact form submitted:', form)

    setTimeout(() => {
      setSubmitting(false)
      setSubmitted(true)
    }, 400)
  }

  return (
    <main className="flex-1 bg-ivory px-8 py-16">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">

        <div>
          <h1 className="font-serif text-4xl text-charcoal-text mb-4">Get in Touch</h1>
          <p className="font-sans text-charcoal-text/70 leading-relaxed mb-10">
            Whether you have a question about an existing order, a bespoke idea you're still
            shaping, or just want to say hello — we'd love to hear from you.
          </p>

          <div className="flex flex-col gap-6">
            <div>
              <h2 className="font-sans text-sm uppercase tracking-wide text-charcoal-text mb-2">
                Studio
              </h2>
              <p className="font-sans text-charcoal-text/70">
                Lagos, Nigeria<br />
                (Exact studio address shared upon consultation booking)
              </p>
            </div>

            <div>
              <h2 className="font-sans text-sm uppercase tracking-wide text-charcoal-text mb-2">
                Reach Us Directly
              </h2>
              <div className="flex flex-col gap-2 font-sans text-charcoal-text">

                <a
                  href="https://wa.me/2349131067762"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-burgundy transition-colors w-fit"
                >
                  WhatsApp — +234 913 106 7762
                </a>

                <a
                  href="https://wa.me/2349090094492"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-burgundy transition-colors w-fit"
                >
                  WhatsApp — +234 909 009 4492
                </a>
                <a
                  href="https://instagram.com/esv.ng_"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-burgundy transition-colors w-fit"
                >
                  Instagram — @esv.ng_
                </a>
                <a href="mailto:enniestylenvogue@gmail.com" className="hover:text-burgundy transition-colors w-fit">
                  hello@esv.ng
                </a>
              </div>
            </div>
          </div>
        </div >

        <div>
          {submitted ? (
            <div className="bg-sand/40 p-8 text-center">
              <h2 className="font-serif text-2xl text-charcoal-text mb-2">Message sent</h2>
              <p className="font-sans text-charcoal-text/70">
                Thank you for reaching out — we'll get back to you within 1–2 business days.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div>
                <label className="font-sans text-sm text-charcoal-text/70 block mb-1">Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  className="w-full border border-charcoal-text/20 px-4 py-2 font-sans text-charcoal-text focus:outline-none focus:border-burgundy"
                />
              </div>

              <div>
                <label className="font-sans text-sm text-charcoal-text/70 block mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  className="w-full border border-charcoal-text/20 px-4 py-2 font-sans text-charcoal-text focus:outline-none focus:border-burgundy"
                />
              </div>

              <div>
                <label className="font-sans text-sm text-charcoal-text/70 block mb-1">Message</label>
                <textarea
                  name="message"
                  rows={6}
                  required
                  value={form.message}
                  onChange={handleChange}
                  className="w-full border border-charcoal-text/20 px-4 py-2 font-sans text-charcoal-text focus:outline-none focus:border-burgundy resize-none"
                />
              </div>

              <Button type="submit" variant="primary" disabled={submitting}>
                {submitting ? 'Sending...' : 'Send Message'}
              </Button>
            </form>
          )}
        </div>

      </div >
    </main >
  )
}