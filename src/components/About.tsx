import { TreePine, Users, MapPin } from 'lucide-react'

export default function About() {
  return (
    <section id="about" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          {/* Left: Image placeholder / visual */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl border border-white/5 bg-gradient-to-br from-brand-600/20 via-brand-500/10 to-dark-900 overflow-hidden flex items-center justify-center">
              <div className="text-center p-8">
                <TreePine className="mx-auto h-20 w-20 text-brand-400/60" />
                <p className="mt-6 text-2xl font-bold text-white">
                  First Green Lawn Care
                </p>
                <p className="mt-2 text-brand-400 font-medium">
                  Family-Owned Since 2007
                </p>
              </div>
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-2 sm:right-6 rounded-xl border border-white/10 bg-dark-900/90 backdrop-blur-md p-4 shadow-2xl">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-600/20">
                  <Users className="h-5 w-5 text-brand-400" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Harry & Kristin</p>
                  <p className="text-xs text-dark-400">Owners & Operators</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Text */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-400">
              Our Story
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Meet the Engleharts
            </h2>
            <div className="mt-6 space-y-4 text-dark-300 leading-relaxed">
              <p>
                First Green Lawn Care was founded in 2007 by Harry and Kristin
                Englehart with a simple mission: deliver honest, high-quality
                lawn care to the Charlotte community. What started as a small
                family operation has grown into one of the area's most trusted
                lawn care providers.
              </p>
              <p>
                Kristin serves as Owner and Manager, overseeing day-to-day
                operations and ensuring every customer receives the personal
                attention they deserve. Harry leads the field crews, bringing
                his deep knowledge of Carolina turf and landscapes to every job.
              </p>
              <p>
                With a 4.3-star BBB rating and customers who have stuck with them
                for over 15 years, the Engleharts have proven that quality work
                and genuine care create lasting relationships. They treat every
                lawn like their own.
              </p>
            </div>
            <div className="mt-8 flex items-center gap-3 text-sm text-dark-400">
              <MapPin className="h-4 w-4 text-brand-400" />
              <span>Serving Charlotte, NC & Surrounding Areas</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
