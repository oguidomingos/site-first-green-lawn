import { Phone, ArrowRight, Shield } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-brand-600/10 rounded-full blur-[128px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-brand-500/8 rounded-full blur-[96px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,var(--color-dark-950)_70%)]" />
      </div>

      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="max-w-4xl">
          {/* Badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-brand-500/20 bg-brand-500/10 px-4 py-2">
            <Shield className="h-4 w-4 text-brand-400" />
            <span className="text-sm font-medium text-brand-300">Since 2007 · Charlotte, NC</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Charlotte's Trusted{' '}
            <span className="text-brand-400">Lawn Care</span>
          </h1>

          {/* Subtitle */}
          <p className="mt-6 max-w-2xl text-lg text-dark-300 leading-relaxed sm:text-xl">
            Full-service lawn care for homes and businesses across Charlotte, NC.
            From weekly mowing to seasonal cleanup — Harry and Kristin Englehart
            have kept Charlotte green for nearly two decades.
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <a
              href="tel:7045440016"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-brand-600 px-8 py-4 text-base font-semibold text-white transition-all hover:bg-brand-500 hover:shadow-xl hover:shadow-brand-600/25 hover:-translate-y-0.5"
            >
              <Phone className="h-5 w-5" />
              Call (704) 544-0016
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/10 bg-white/5 px-8 py-4 text-base font-semibold text-white transition-all hover:bg-white/10 hover:border-white/20 hover:-translate-y-0.5"
            >
              Our Services
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {[
              { value: '18+', label: 'Years in Business' },
              { value: '4.3★', label: 'BBB Rating' },
              { value: '15+', label: 'Years of Loyal Clients' },
              { value: '100%', label: 'Full-Service Care' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-bold text-white sm:text-3xl">{stat.value}</p>
                <p className="mt-1 text-sm text-dark-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
