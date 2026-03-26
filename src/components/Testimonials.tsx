import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'David R.',
    location: 'South Charlotte',
    text: 'We have used First Green for over 12 years and they never disappoint. Harry and his crew are always professional, on time, and our lawn has never looked better. Highly recommend!',
    rating: 5,
  },
  {
    name: 'Jennifer M.',
    location: 'Ballantyne',
    text: 'Kristin is wonderful to work with. She set up a fertilization and weed control program for us, and within two months the difference was incredible. The best lawn care service in Charlotte.',
    rating: 5,
  },
  {
    name: 'Robert & Linda K.',
    location: 'Matthews, NC',
    text: 'We switched to First Green after a bad experience with a national chain. Night and day difference. The personal attention, the quality of work — you can tell this is a family that takes pride in what they do.',
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950 via-brand-950/10 to-dark-950" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-400">
            Testimonials
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            What Our Customers Say
          </h2>
          <p className="mt-4 text-lg text-dark-400 leading-relaxed">
            Don't take our word for it — hear from the homeowners who
            trust First Green with their properties.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="relative rounded-2xl border border-white/5 bg-white/[0.02] p-8 transition-all hover:border-brand-500/20 hover:bg-brand-500/[0.03]"
            >
              <Quote className="h-8 w-8 text-brand-600/30" />
              {/* Stars */}
              <div className="mt-4 flex gap-1">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-brand-400 text-brand-400" />
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-dark-300">
                "{t.text}"
              </p>
              <div className="mt-6 border-t border-white/5 pt-4">
                <p className="text-sm font-semibold text-white">{t.name}</p>
                <p className="text-xs text-dark-400">{t.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
