import { useState } from 'react'
import { Clock, Mail, MapPin, Phone, Send } from 'lucide-react'
import SectionHeading from '../../components/common/SectionHeading'
import InputField from '../../components/common/InputField'
import Button from '../../components/common/Button'
import { CLUB_INFO } from '../../data/clubInfo'
import { useToast } from '../../context/ToastContext'

const EMPTY_FORM = {
  name: '',
  email: '',
  phone: '',
  subject: 'Membership Inquiry',
  message: '',
}

export default function ContactPage() {
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const { showToast } = useToast()

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Please enter your full name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Please enter a valid email address.'
    if (form.phone && form.phone.length < 7) e.phone = 'Enter a valid phone number.'
    if (form.message.trim().length < 10) e.message = 'Message should be at least 10 characters.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (ev) => {
    ev.preventDefault()
    if (!validate()) return
    setSubmitted(true)
    showToast('Your message has been logged in this demo interface. Thank you!', 'success', 'Message Sent')
    setForm(EMPTY_FORM)
  }

  return (
    <div className="bg-[#080808] text-white pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Contact"
          accentWord="MR.GYM"
          description="Questions about memberships, personal training, or supervised boxing programs? Reach out using our configurable sample contact details below."
        />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Info Column */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-[#151515] border border-white/8 rounded-2xl p-6 space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#C6FF00]/12 border border-[#C6FF00]/25 text-[#C6FF00] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400">Club Address (Sample)</h3>
                  <p className="text-sm text-white mt-1">{CLUB_INFO.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#C6FF00]/12 border border-[#C6FF00]/25 text-[#C6FF00] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400">Phone (Sample)</h3>
                  <p className="text-sm text-white mt-1">{CLUB_INFO.phone}</p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#C6FF00]/12 border border-[#C6FF00]/25 text-[#C6FF00] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400">Email (Sample)</h3>
                  <p className="text-sm text-white mt-1">{CLUB_INFO.email}</p>
                </div>
              </div>
            </div>

            <div className="bg-[#151515] border border-white/8 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-4 h-4 text-[#C6FF00]" />
                <h3 className="font-display text-xl font-bold uppercase text-white">Opening Hours</h3>
              </div>
              <div className="space-y-2.5 text-sm">
                {CLUB_INFO.hours.map((h) => (
                  <div key={h.label} className="flex items-center justify-between border-b border-white/6 pb-2 last:border-0 last:pb-0">
                    <span className="text-zinc-400">{h.label}</span>
                    <span className="font-semibold text-white">{h.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Google Maps Embed Container */}
            <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#151515]">
              <iframe
                title="MR.GYM Mumbai Demo Location Map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=72.815%2C19.045%2C72.845%2C19.075&layer=mapnik"
                className="w-full h-56 grayscale contrast-125 opacity-85"
                loading="lazy"
              />
              <div className="px-4 py-2.5 text-[11px] text-zinc-400 border-t border-white/8">
                Sample map embed — replace coordinates with your club&rsquo;s live Google Maps URL when deploying.
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7 bg-[#151515] border border-white/8 rounded-3xl p-6 sm:p-8 lg:p-10">
            <h2 className="font-display text-3xl font-extrabold uppercase text-white">
              Send Us a <span className="text-[#C6FF00]">Message</span>
            </h2>
            <p className="text-sm text-zinc-400 mt-1 mb-6">
              Our sample front-desk demo responds within one business day.
            </p>

            {submitted && (
              <div className="mb-6 p-4 rounded-xl bg-[#C6FF00]/12 border border-[#C6FF00]/35 text-sm text-[#C6FF00] font-medium">
                Thanks for reaching out! Your demo inquiry was validated and recorded.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InputField
                  id="contact-name"
                  label="Full Name *"
                  placeholder="Rohan Kulkarni"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  error={errors.name}
                />
                <InputField
                  id="contact-email"
                  label="Email Address *"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  error={errors.email}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InputField
                  id="contact-phone"
                  label="Phone Number"
                  placeholder="+91 98201 44510"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  error={errors.phone}
                />
                <InputField
                  id="contact-subject"
                  label="Subject"
                  as="select"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  options={[
                    'Membership Inquiry',
                    'Boxing Academy & Sparring Clearance',
                    'Personal Training Consultation',
                    'Corporate / Group Plans',
                    'General Question',
                  ]}
                />
              </div>

              <InputField
                id="contact-message"
                label="Message *"
                as="textarea"
                rows={5}
                placeholder="Tell us about your training goals, preferred programs, or schedule..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                error={errors.message}
              />

              <Button type="submit" size="lg" fullWidth icon={Send} iconPosition="right">
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
