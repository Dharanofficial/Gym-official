import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, ShieldAlert, Swords } from 'lucide-react'
import HeroSection from '../../components/common/HeroSection'
import SectionHeading from '../../components/common/SectionHeading'
import BoxingCard from '../../components/cards/BoxingCard'
import TrainerCard from '../../components/cards/TrainerCard'
import ScheduleTable from '../../components/cards/ScheduleTable'
import Modal from '../../components/common/Modal'
import Button from '../../components/common/Button'
import {
  BOXING_CATEGORIES,
  BOXING_EQUIPMENT,
  BOXING_PLANS,
  BOXING_TECHNIQUES,
} from '../../data/boxing'
import { getMedia } from '../../data/media'
import { useGymData } from '../../context/GymDataContext'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { formatCurrency } from '../../utils/helpers'

export default function BoxingPage() {
  const {
    boxingClasses,
    trainers,
    schedule,
    bookings,
    boxingProgress,
    updateBoxingSkill,
    bookScheduleClass,
    bookQuickBoxingOrConsultation,
  } = useGymData()
  const { user } = useAuth()
  const { showToast } = useToast()

  const [trackFilter, setTrackFilter] = useState('All')
  const [activeBookingClass, setActiveBookingClass] = useState(null)
  const [preferredDay, setPreferredDay] = useState('Monday')
  const [preferredTime, setPreferredTime] = useState('18:00 – 19:00')

  const boxingCoaches = trainers.filter((t) => t.category === 'Boxing Coaches')
  const boxingSchedule = schedule.filter((s) => s.category === 'Boxing')

  const filteredBoxing = useMemo(
    () =>
      trackFilter === 'All'
        ? boxingClasses
        : boxingClasses.filter((b) => b.track === trackFilter),
    [boxingClasses, trackFilter]
  )

  const bookedKeys = useMemo(
    () =>
      new Set(
        bookings
          .filter((b) => !user || b.member === user.name || b.member === 'Arjun Sharma')
          .map((b) => `${b.className}-${b.day}-${b.time}`)
      ),
    [bookings, user]
  )

  const confirmQuickBooking = () => {
    if (!activeBookingClass) return
    bookQuickBoxingOrConsultation({
      memberName: user?.name || 'Guest Member',
      className: activeBookingClass.name,
      day: preferredDay,
      time: preferredTime,
      trainer: activeBookingClass.coach,
      category: 'Boxing',
    })
    showToast(
      `${activeBookingClass.name} booked for ${preferredDay} (${preferredTime}). Demo booking saved locally.`,
      'success',
      'Boxing Slot Reserved'
    )
    setActiveBookingClass(null)
  }

  const handleScheduleBook = (slot) => {
    const res = bookScheduleClass(slot, user?.name || 'Guest Member')
    if (res.ok) {
      showToast(`Confirmed ${slot.className} on ${slot.day}.`, 'success', 'Class Booked')
    } else {
      showToast(res.error, 'warning', 'Booking Notice')
    }
  }

  return (
    <div className="bg-[#080808] text-white">
      {/* 1. Boxing Hero */}
      <HeroSection
        image={getMedia('boxing')}
        eyebrow="MR.GYM Combat Sports Academy"
        title="FIGHT HARD."
        accentText="TRAIN LIKE A PRO."
        description="Dedicated 20ft elevated ring, 24 leather heavy bags, hardwood speed-bag stations, and elite corner coaching. Clear separation between non-contact Fitness Boxing and supervised technical sparring."
        primaryCta={{ label: 'Explore Boxing Classes', to: '#boxing-programs' }}
        secondaryCta={{ label: 'Weekly Timetable', to: '#boxing-schedule' }}
        accent="crimson"
        minHeight="min-h-[82vh]"
        stats={[
          { value: '14', label: 'Boxing Programs' },
          { value: '24', label: 'Pro Heavy Bags' },
          { value: '100%', label: 'Coach Supervised' },
        ]}
      />

      {/* Safety Distinction Notice */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="bg-[#160f0e] border border-[#F44336]/45 rounded-2xl p-5 sm:p-6 flex flex-col md:flex-row items-start md:items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-[#F44336]/20 text-[#F44336] flex items-center justify-center shrink-0">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div className="flex-1 text-sm">
            <h3 className="font-display text-xl font-bold uppercase text-white">
              Fitness Boxing vs. Supervised Sparring Policy
            </h3>
            <p className="text-zinc-300 mt-1">
              <strong className="text-[#C6FF00]">Fitness Boxing &amp; Bag Classes</strong> are strictly non-contact and open to all members with hand wraps and gloves.{' '}
              <strong className="text-[#F44336]">Defensive &amp; Sparring Sessions</strong> require head coach clearance, ringside supervision, and mandatory headgear, mouthguard, groin guard, and 16 oz sparring gloves.
            </p>
          </div>
        </div>
      </section>

      {/* 1b. Featured Boxing Roster */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <SectionHeading
          eyebrow="MR.GYM Fight Identity"
          title="Boxing"
          accentWord="Athletes & Coach"
          accent="crimson"
          className="mb-8"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { name: 'Rafael Cruz', role: 'Male Boxing Athlete', kit: 'Black & Crimson Boxing Kit', img: 'charRafael' },
            { name: 'Nadia Sato', role: 'Female Boxing Athlete', kit: 'Black & Electric Lime Kit', img: 'charNadia' },
            { name: 'Darius Stone', role: 'Head Boxing Coach', kit: 'MR.GYM Vest & Focus Mitts', img: 'charDarius' },
          ].map((b) => (
            <div key={b.name} className="group bg-[#151515] border border-white/10 hover:border-[#F44336]/50 rounded-2xl overflow-hidden transition-colors">
              <div className="aspect-[3/4] max-h-[380px] overflow-hidden">
                <img
                  src={getMedia(b.img)}
                  alt={b.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F44336]">{b.role}</div>
                <h3 className="font-display text-2xl font-extrabold uppercase text-white mt-0.5">{b.name}</h3>
                <p className="text-xs text-zinc-400 mt-1">{b.kit}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Boxing Programs */}
      <section id="boxing-programs" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <SectionHeading
            eyebrow="14 Specialized Tracks"
            title="Boxing"
            accentWord="Programs"
            accent="crimson"
            description="From beginner stance clinics and heavy bag cardio to speed bag rhythm labs and coach-supervised ring craft."
          />
          <div className="flex flex-wrap gap-2">
            {BOXING_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setTrackFilter(cat)}
                className={`px-3.5 py-2 rounded-full text-xs font-bold uppercase tracking-wider border cursor-pointer transition-colors ${
                  trackFilter === cat
                    ? 'bg-[#F44336] text-white border-[#F44336]'
                    : 'bg-[#151515] text-zinc-300 border-white/10 hover:border-[#F44336]/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBoxing.map((cls) => (
            <BoxingCard key={cls.id} boxingClass={cls} onBook={setActiveBookingClass} />
          ))}
        </div>
      </section>

      {/* 3. Core Boxing Techniques */}
      <section className="py-20 bg-[#0d0d0d] border-y border-white/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Fundamentals Breakdown"
            title="Boxing"
            accentWord="Techniques"
            accent="crimson"
            description="Every fighter at MR.GYM builds from eight timeless mechanical pillars before layering speed and pressure."
            className="mb-12"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {BOXING_TECHNIQUES.map((tech) => (
              <div
                key={tech.code}
                className="bg-[#161616] border border-white/8 hover:border-[#F44336]/45 rounded-2xl p-5 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-3xl font-extrabold text-[#F44336]">{tech.code}</span>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/8 text-zinc-300">
                    {tech.type}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold uppercase text-white mt-3">{tech.name}</h3>
                <p className="text-xs text-zinc-300 mt-2 leading-relaxed">{tech.cue}</p>
                <p className="text-[11px] text-zinc-500 mt-3 pt-3 border-t border-white/8">
                  <strong className="text-zinc-300">Focus:</strong> {tech.focus}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Equipment Showcase & Gallery */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Pro Gear & Ring"
              title="Training"
              accentWord="Equipment"
              accent="crimson"
              className="mb-8"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {BOXING_EQUIPMENT.map((item) => (
                <div key={item.name} className="bg-[#161616] border border-white/8 rounded-2xl p-4">
                  <div className="font-display text-lg font-bold uppercase text-white">{item.name}</div>
                  <p className="text-xs text-zinc-400 mt-1">{item.spec}</p>
                  <span className="inline-block mt-2.5 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#F44336]/15 text-[#F44336]">
                    {item.required}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Boxing Progress Preview */}
          <div className="lg:col-span-6 bg-[#141414] border border-[#F44336]/30 rounded-3xl p-6 sm:p-8">
            <div className="flex items-center justify-between gap-2 mb-5">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#F44336]">
                  <Swords className="w-3.5 h-3.5" /> Interactive Demo Tracker
                </div>
                <h3 className="font-display text-3xl font-bold uppercase text-white mt-1">
                  Boxing Progress Tracker
                </h3>
              </div>
              <Link to="/dashboard" className="text-xs font-semibold text-[#C6FF00] hover:underline">
                Open Hub →
              </Link>
            </div>
            <p className="text-xs text-zinc-400 mb-6">
              Slide any skill rating below to update your demo boxing scorecard (saved to LocalStorage).
            </p>
            <div className="space-y-4">
              {boxingProgress.map((item) => (
                <div key={item.id}>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-semibold text-white">{item.skill}</span>
                    <span className="font-bold text-[#F44336]">{item.score}%</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    value={item.score}
                    onChange={(e) => updateBoxingSkill(item.id, e.target.value)}
                    className="w-full accent-[#F44336] cursor-pointer"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Boxing Coaches */}
      <section className="py-20 bg-[#0d0d0d] border-y border-white/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Corner Team"
            title="Professional"
            accentWord="Boxing Coaches"
            accent="crimson"
            className="mb-10"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {boxingCoaches.map((coach) => (
              <TrainerCard
                key={coach.id}
                trainer={coach}
                onBook={(c) => {
                  bookQuickBoxingOrConsultation({
                    memberName: user?.name || 'Guest Member',
                    className: `Boxing Assessment w/ ${c.name}`,
                    day: 'Upcoming Week',
                    time: 'By Request',
                    trainer: c.name,
                    category: 'Boxing',
                  })
                  showToast(`Requested boxing session with ${c.name}.`, 'success', 'Booked')
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Weekly Boxing Timetable */}
      <section id="boxing-schedule" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <SectionHeading
          eyebrow="Ring & Arena Hours"
          title="Weekly Boxing"
          accentWord="Timetable"
          accent="crimson"
          className="mb-8"
        />
        <ScheduleTable classes={boxingSchedule} onBook={handleScheduleBook} bookedClassKeys={bookedKeys} />
      </section>

      {/* 7. Boxing Membership Plans */}
      <section className="py-20 bg-[#0d0d0d] border-t border-white/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Sample Boxing Pricing"
            title="Boxing"
            accentWord="Membership Tracks"
            accent="crimson"
            align="center"
            className="mb-12"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BOXING_PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-3xl p-7 border flex flex-col justify-between ${
                  plan.popular
                    ? 'bg-[#1a1010] border-2 border-[#F44336] crimson-border-glow'
                    : 'bg-[#161616] border-white/10'
                }`}
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#F44336]">
                    {plan.track}
                  </span>
                  <h3 className="font-display text-2xl font-extrabold uppercase text-white mt-1">{plan.name}</h3>
                  <p className="text-sm text-zinc-400 mt-2">{plan.desc}</p>
                  <div className="mt-5 pb-5 border-b border-white/10 flex items-baseline gap-1">
                    <span className="font-display text-5xl font-extrabold text-white">
                      {formatCurrency(plan.priceMonthly)}
                    </span>
                    <span className="text-sm text-zinc-400">/ mo (demo)</span>
                  </div>
                  <ul className="mt-5 space-y-2.5 text-sm text-zinc-200">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#F44336] shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link to="/membership" className="mt-7 block">
                  <Button variant={plan.popular ? 'crimson' : 'outlineCrimson'} fullWidth>
                    Select {plan.name}
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Booking Modal */}
      <Modal
        isOpen={Boolean(activeBookingClass)}
        onClose={() => setActiveBookingClass(null)}
        title={`Reserve: ${activeBookingClass?.name || ''}`}
        subtitle={`Coach ${activeBookingClass?.coach} · ${activeBookingClass?.track}`}
        footer={
          <>
            <Button variant="secondary" onClick={() => setActiveBookingClass(null)}>
              Cancel
            </Button>
            <Button variant="crimson" onClick={confirmQuickBooking}>
              Confirm Demo Booking
            </Button>
          </>
        }
      >
        {activeBookingClass && (
          <div className="space-y-4">
            <p className="text-sm text-zinc-300">{activeBookingClass.desc}</p>
            <div className="bg-[#121212] border border-[#F44336]/30 rounded-xl p-3.5 text-xs text-zinc-300 space-y-1">
              <div>
                <strong className="text-white">Required Gear:</strong> {activeBookingClass.equipment}
              </div>
              <div>
                <strong className="text-white">Supervision:</strong> {activeBookingClass.supervision}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Preferred Day
                <select
                  value={preferredDay}
                  onChange={(e) => setPreferredDay(e.target.value)}
                  className="mt-1.5 w-full bg-[#121212] border border-white/12 rounded-xl px-3 py-2.5 text-sm text-white"
                >
                  {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </label>
              <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Preferred Slot
                <select
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)}
                  className="mt-1.5 w-full bg-[#121212] border border-white/12 rounded-xl px-3 py-2.5 text-sm text-white"
                >
                  {['09:00 – 09:45', '17:30 – 18:30', '18:00 – 19:00', '19:30 – 20:30'].map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
