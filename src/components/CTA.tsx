import { Phone, ArrowRight } from 'lucide-react'

export default function CTA() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-brand-500/20 bg-gradient-to-br from-brand-600/20 via-brand-500/10 to-dark-900 p-12 sm:p-16 lg:p-20">
          {/* Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-500/10 rounded-full blur-[120px]" />

          <div className="relative text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Ready for a Greener Lawn?
            </h2>
            <p className="mt-6 text-lg text-dark-300 leading-relaxed">
              Get a free estimate from Charlotte's most trusted lawn care team.
              One call is all it takes to transform your property.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="tel:7045440016"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-brand-600 px-8 py-4 text-base font-semibold text-white transition-all hover:bg-brand-500 hover:shadow-xl hover:shadow-brand-600/25 hover:-translate-y-0.5"
              >
                <Phone className="h-5 w-5" />
                Call (704) 544-0016
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/10 bg-white/5 px-8 py-4 text-base font-semibold text-white transition-all hover:bg-white/10 hover:border-white/20 hover:-translate-y-0.5"
              >
                Send a Message
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
