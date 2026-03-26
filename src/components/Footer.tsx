import { TreePine, Phone, Mail, MapPin } from 'lucide-react'

const services = [
  'Lawn Mowing',
  'Fertilization',
  'Weed Control',
  'Aeration',
  'Seasonal Cleanup',
  'Landscaping',
]

const quickLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'About', href: '#about' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-dark-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Col 1: Brand */}
          <div>
            <a href="#" className="flex items-center gap-2.5 group">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 transition-colors group-hover:bg-brand-500">
                <TreePine className="h-5 w-5 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold tracking-tight text-white leading-tight">First Green</span>
                <span className="text-[10px] font-medium uppercase tracking-widest text-brand-400 leading-tight">Lawn Care</span>
              </div>
            </a>
            <p className="mt-4 text-sm text-dark-400 leading-relaxed">
              Family-owned lawn care serving Charlotte, NC since 2007. Trusted
              by homeowners for nearly two decades.
            </p>
          </div>

          {/* Col 2: Services */}
          <div>
            <h4 className="text-sm font-semibold text-white">Services</h4>
            <ul className="mt-4 space-y-3">
              {services.map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    className="text-sm text-dark-400 transition-colors hover:text-white"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-white">Quick Links</h4>
            <ul className="mt-4 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-dark-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact */}
          <div>
            <h4 className="text-sm font-semibold text-white">Contact</h4>
            <ul className="mt-4 space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                <a href="tel:7045440016" className="text-sm text-dark-400 hover:text-white transition-colors">
                  (704) 544-0016
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                <a href="mailto:firstgreencarolina@gmail.com" className="text-sm text-dark-400 hover:text-white transition-colors break-all">
                  firstgreencarolina@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                <span className="text-sm text-dark-400">Charlotte, NC & Surrounding Areas</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 sm:flex-row">
          <p className="text-xs text-dark-500">
            &copy; {new Date().getFullYear()} First Green Lawn Care. All rights reserved.
          </p>
          <p className="text-xs text-dark-600">
            Charlotte, NC &middot; Family-Owned Since 2007
          </p>
        </div>
      </div>
    </footer>
  )
}
