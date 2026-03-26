import { Calendar, Star, Heart, Wrench } from 'lucide-react'

const reasons = [
  {
    icon: Calendar,
    title: 'Since 2007',
    description:
      'Nearly two decades of lawn care experience in the Charlotte, NC area. We know the local soil, climate, and what your lawn needs.',
  },
  {
    icon: Star,
    title: 'BBB 4.3-Star Rating',
    description:
      'Consistently high ratings with the Better Business Bureau. Our reputation is built on honest work and reliable results.',
  },
  {
    icon: Heart,
    title: 'Loyal Customers 15+ Years',
    description:
      'Many of our clients have been with us since the beginning. That kind of loyalty speaks louder than any advertisement.',
  },
  {
    icon: Wrench,
    title: 'Full-Service Care',
    description:
      'One team for everything — mowing, fertilization, weed control, aeration, cleanup, and landscaping. No need to juggle multiple vendors.',
  },
]

export default function WhyUs() {
  return (
    <section id="why-us" className="relative py-24 lg:py-32">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950 via-brand-950/10 to-dark-950" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-400">
            Why First Green
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Charlotte Trusts First Green
          </h2>
          <p className="mt-4 text-lg text-dark-400 leading-relaxed">
            Family-owned, BBB-rated, and backed by almost two decades of
            satisfied customers.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, i) => (
            <div
              key={reason.title}
              className="relative rounded-2xl border border-white/5 bg-white/[0.02] p-8 text-center transition-all hover:border-brand-500/20 hover:bg-brand-500/[0.03]"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-600/10 text-brand-400">
                <reason.icon className="h-7 w-7" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-white">
                {reason.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-dark-400">
                {reason.description}
              </p>
              {/* Number */}
              <span className="absolute top-4 right-5 text-5xl font-black text-white/[0.03]">
                {String(i + 1).padStart(2, '0')}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
