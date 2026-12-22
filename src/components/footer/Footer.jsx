import { Link } from 'react-router-dom'
import { Dumbbell, Instagram, Mail, MapPin, Phone, Twitter, Youtube } from 'lucide-react'
import { CLUB_INFO } from '../../data/clubInfo'

export default function Footer() {
  return (
    <footer className="bg-[#0b0b0b] border-t border-white/8 text-zinc-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2.5 w-fit">
              <div className="w-10 h-10 rounded-xl bg-[#C6FF00] text-[#080808] flex items-center justify-center">
                <Dumbbell className="w-5 h-5 stroke-[2.5]" />
              </div>
              <div className="leading-none">
                <div className="font-display text-2xl font-extrabold text-white">
                  MR.<span className="text-[#C6FF00]">GYM</span>
                </div>
                <div className="text-[9px] font-semibold uppercase tracking-[0.22em] text-zinc-500">
                  Fitness &amp; Boxing Club
                </div>
              </div>
            </Link>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6FF00]">
              {CLUB_INFO.tagline}
            </p>
            <p className="text-sm text-zinc-400 leading-relaxed">
              International-standard bodybuilding, strength training, athletic conditioning, and boxing training club built for serious results.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              {[
                { Icon: Instagram, label: 'Instagram', href: 'https://instagram.com' },
                { Icon: Youtube, label: 'YouTube', href: 'https://youtube.com' },
                { Icon: Twitter, label: 'X / Twitter', href: 'https://x.com' },
              ].map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-[#181818] border border-white/10 hover:border-[#C6FF00] hover:text-[#C6FF00] flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Explore Links */}
          <div>
            <h4 className="font-display text-lg font-bold uppercase tracking-wider text-white mb-4">
              Club &amp; Training
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { to: '/online-training', label: 'Online Training Hub' },
                { to: '/online-boxing', label: 'Online Boxing Academy' },
                { to: '/online-weight-loss', label: 'Online Weight Loss' },
                { to: '/programs', label: 'Fitness Programs' },
                { to: '/boxing', label: 'Boxing Arena' },
                { to: '/trainers', label: 'Professional Trainers' },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="hover:text-[#C6FF00] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Member Access */}
          <div>
            <h4 className="font-display text-lg font-bold uppercase tracking-wider text-white mb-4">
              Memberships
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { to: '/online-membership', label: 'Online Plans (INR)' },
                { to: '/membership', label: 'Gym Memberships' },
                { to: '/schedule', label: 'Weekly Schedule' },
                { to: '/login', label: 'Login (All 4 Roles)' },
                { to: '/trainer/dashboard', label: 'Trainer Dashboard' },
                { to: '/coach/dashboard', label: 'Nutrition Coach Hub' },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="hover:text-[#C6FF00] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg font-bold uppercase tracking-wider text-white mb-4">
              Sample Club Info
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C6FF00] shrink-0 mt-0.5" />
                <span>{CLUB_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C6FF00] shrink-0" />
                <span>{CLUB_INFO.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C6FF00] shrink-0" />
                <span>{CLUB_INFO.email}</span>
              </li>
            </ul>
            <p className="mt-4 text-[11px] text-zinc-500 border border-white/8 rounded-lg p-2.5 bg-[#121212]">
              Demo application using sample pricing, local browser storage, and simulated authentication. No real payments are processed.
            </p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} MR.GYM – Fitness &amp; Boxing Club. All demo rights reserved.</p>
          <p className="font-semibold uppercase tracking-[0.2em] text-zinc-400">
            Build Strong · Fight Hard · Transform Yourself
          </p>
        </div>
      </div>
    </footer>
  )
}
