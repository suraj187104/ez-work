import { useMemo, useState } from 'react'

const initialState = {
  name: '',
  email: '',
  phone: '',
  message: '',
}

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const phoneRegex = /^[0-9+\-()\s]{7,}$/

export default function ContactForm() {
  const [formData, setFormData] = useState(initialState)
  const [errors, setErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false)
  const [status, setStatus] = useState(null)

  const isSubmitDisabled = useMemo(() => isLoading, [isLoading])

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const validate = () => {
    const nextErrors = {}

    if (!formData.name.trim()) {
      nextErrors.name = 'Name is required.'
    }

    if (!formData.email.trim()) {
      nextErrors.email = 'Email is required.'
    } else if (!emailRegex.test(formData.email)) {
      nextErrors.email = 'Please enter a valid email address.'
    }

    if (!formData.phone.trim()) {
      nextErrors.phone = 'Phone is required.'
    } else if (!phoneRegex.test(formData.phone)) {
      nextErrors.phone = 'Please share a reachable phone number.'
    }

    if (!formData.message.trim()) {
      nextErrors.message = 'Message cannot be empty.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setStatus(null)

    if (!validate()) return

    setIsLoading(true)

    try {
      const response = await fetch('https://vernanbackend.ezlab.in/api/contact-us/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error('Failed to submit form')
      }

      await response.json()
      setStatus({ type: 'success', message: 'Form Submitted' })
      setFormData(initialState)
    } catch (error) {
      console.error('Contact form submission failed', error)
      setStatus({ type: 'error', message: 'Something went wrong. Please try again shortly.' })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-peach-50 py-16 sm:py-24">
      <img
        src="/assets/lace-corner.svg"
        alt="Decorative lace"
        className="pointer-events-none absolute -left-44 top-0 w-[22rem] max-w-none opacity-60"
      />
      <img
        src="/assets/lace-corner.svg"
        alt="Decorative lace"
        className="pointer-events-none absolute bottom-[-6rem] right-[-4rem] w-[20rem] max-w-none rotate-180 opacity-60"
      />

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-4 md:flex-row">
        <div className="flex-1">
          <span className="inline-flex rounded-full bg-peach-100 px-4 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-brand-brown/70">
            Join the Story
          </span>
          <h2 className="mt-6 font-display text-3xl text-brand-brown md:text-4xl">Ready to collaborate with us?</h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-brand-brown/80">
            Whether you have an idea, a question, or simply want to explore how we can collaborate, our inbox is open.
            Share a little about your story and we will be in touch soon.
          </p>
          <div className="mt-10 space-y-2 text-sm text-brand-brown/70">
            <a href="mailto:hello@vfilms.com" className="transition hover:text-brand-orange">hello@vfilms.com</a>
            <a href="tel:+911234567890" className="transition hover:text-brand-orange">+91 12345 67890</a>
          </div>
        </div>

        <div className="flex-1">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-[2.5rem] border border-peach-200 bg-white/85 p-8 shadow-card backdrop-blur"
          >
            <div className="space-y-5">
              <Field
                id="name"
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                error={errors.name}
              />
              <Field
                id="email"
                name="email"
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                error={errors.email}
              />
              <Field
                id="phone"
                name="phone"
                placeholder="Phone"
                value={formData.phone}
                onChange={handleChange}
                error={errors.phone}
              />
              <Field
                id="message"
                name="message"
                as="textarea"
                placeholder="Message"
                value={formData.message}
                onChange={handleChange}
                error={errors.message}
                rows={4}
              />
            </div>

            {status && (
              <p
                className={`mt-6 rounded-2xl px-4 py-3 text-sm font-medium ${
                  status.type === 'success'
                    ? 'bg-green-100 text-green-700'
                    : 'bg-red-100 text-red-700'
                }`}
                role={status.type === 'error' ? 'alert' : 'status'}
              >
                {status.message}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitDisabled}
              className="group mt-6 flex w-full items-center justify-center gap-3 rounded-full bg-brand-orange px-8 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-white transition hover:bg-brand-orange/90 disabled:cursor-not-allowed disabled:bg-brand-orange/50"
            >
              {isLoading ? 'Submitting…' : 'Submit'}
              {!isLoading && <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1">→</span>}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

function Field({ as = 'input', error, className = '', ...props }) {
  const Component = as
  return (
    <label className="flex flex-col gap-2 text-sm font-medium text-brand-brown/80">
      <Component
        className={`rounded-2xl border border-peach-200 bg-white px-4 py-3 text-base text-brand-brown placeholder-brand-brown/40 focus:border-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange/30 ${
          className
        } ${error ? 'border-red-300 focus:ring-red-200' : ''}`}
        {...props}
      />
      {error && <span className="text-xs font-medium text-red-500">{error}</span>}
    </label>
  )
}
