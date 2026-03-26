import { Scissors, Droplets, Sprout, Wind, Leaf, Flower2 } from 'lucide-react'

const services = [
  {
    icon: Scissors,
    title: 'Lawn Mowing',
    description:
      'Weekly and bi-weekly mowing services with precision edging and clean-up. We keep your lawn looking sharp all season long.',
  },
  {
    icon: Droplets,
    title: 'Fertilization',
    description:
      'Customized fertilization programs tailored to Charlotte\'s climate and your soil type. Lush, green results guaranteed.',
  },
  {
    icon: Sprout,
    title: 'Weed Control',
    description:
      'Pre-emergent and post-emergent weed treatments to keep dandelions, crabgrass, and invasives out of your lawn.',
  },
  {
    icon: Wind,
    title: 'Aeration',
    description:
      'Core aeration to relieve soil compaction, improve drainage, and let nutrients reach the root zone for a healthier lawn.',
  },
  {
    icon: Leaf,
    title: 'Seasonal Cleanup',
    description:
      'Spring and fall cleanups including leaf removal, debris clearing, and bed preparation so your property stays pristine year-round.',
  },
  {
    icon: Flower2,
    title: 'Landscaping',
    description:
      'Design, installation, and maintenance of flower beds, shrubs, mulch, and hardscaping to enhance your curb appeal.',
  },
]

export default function Services() {
  return (
    <section id="services" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-400">
            What We Do
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Full-Service Lawn Care
          </h2>
          <p className="mt-4 text-lg text-dark-400 leading-relaxed">
            From mowing to landscaping, First Green Lawn Care covers every
            aspect of keeping your property beautiful.
          </p>
        </div>

        {/* Grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group relative rounded-2xl border border-white/5 bg-white/[0.02] p-8 transition-all hover:border-brand-500/20 hover:bg-brand-500/[0.03]"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600/10 text-brand-400 transition-colors group-hover:bg-brand-600/20">
                <service.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-white">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-dark-400">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
