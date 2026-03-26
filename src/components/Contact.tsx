import { useState } from 'react'
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-400">
            Get in Touch
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Contact Us
          </h2>
          <p className="mt-4 text-lg text-dark-400 leading-relaxed">
            Reach out for a free estimate or to learn more about our services.
            We'd love to hear from you.
          </p>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-5">
          {/* Form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="rounded-2xl border border-brand-500/20 bg-brand-500/[0.05] p-12 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-600/20">
                  <Send className="h-7 w-7 text-brand-400" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-white">
                  Message Sent!
                </h3>
                <p className="mt-3 text-dark-400">
                  Thank you for reaching out. We'll get back to you within one
                  business day.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-dark-300">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      className="mt-2 block w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-dark-500 outline-none transition-colors focus:border-brand-500/50 focus:ring-0"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-dark-300">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      className="mt-2 block w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-dark-500 outline-none transition-colors focus:border-brand-500/50 focus:ring-0"
                      placeholder="you@example.com"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-dark-300">
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    className="mt-2 block w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-dark-500 outline-none transition-colors focus:border-brand-500/50 focus:ring-0"
                    placeholder="(704) 555-1234"
                  />
                </div>
                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-dark-300">
                    Service Interested In
                  </label>
                  <select
                    id="service"
                    className="mt-2 block w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition-colors focus:border-brand-500/50 focus:ring-0"
                  >
                    <option value="">Select a service</option>
                    <option value="mowing">Lawn Mowing</option>
                    <option value="fertilization">Fertilization</option>
                    <option value="weed-control">Weed Control</option>
                    <option value="aeration">Aeration</option>
                    <option value="cleanup">Seasonal Cleanup</option>
                    <option value="landscaping">Landscaping</option>
                    <option value="other">Other / General Inquiry</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-dark-300">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    required
                    className="mt-2 block w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-dark-500 outline-none transition-colors focus:border-brand-500/50 focus:ring-0 resize-none"
                    placeholder="Tell us about your property and what you need..."
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-600 px-8 py-3.5 text-sm font-semibold text-white transition-all hover:bg-brand-500 hover:shadow-lg hover:shadow-brand-600/25 hover:-translate-y-0.5"
                >
                  <Send className="h-4 w-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-2 space-y-6">
            {[
              {
                icon: Phone,
                label: 'Phone',
                value: '(704) 544-0016',
                href: 'tel:7045440016',
              },
              {
                icon: Mail,
                label: 'Email',
                value: 'firstgreencarolina@gmail.com',
                href: 'mailto:firstgreencarolina@gmail.com',
              },
              {
                icon: MapPin,
                label: 'Service Area',
                value: 'Charlotte, NC & Surrounding Areas',
              },
              {
                icon: Clock,
                label: 'Hours',
                value: 'Mon – Fri: 7:00 AM – 6:00 PM\nSat: 8:00 AM – 2:00 PM',
              },
            ].map((item) => (
              <div
                key={item.label}
                className="flex gap-4 rounded-xl border border-white/5 bg-white/[0.02] p-5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-600/10">
                  <item.icon className="h-5 w-5 text-brand-400" />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-dark-400">
                    {item.label}
                  </p>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="mt-1 block text-sm font-medium text-white hover:text-brand-400 transition-colors"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="mt-1 text-sm font-medium text-white whitespace-pre-line">
                      {item.value}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
