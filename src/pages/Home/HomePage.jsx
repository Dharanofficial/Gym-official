import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  CheckCircle2,
  Dumbbell,
  Flame,
  ShieldCheck,
  Swords,
  Trophy,
  Zap,
} from 'lucide-react'
import CharacterRosterSection from '../../components/showcase/CharacterRosterSection'
import EquipmentShowcaseSection from '../../components/showcase/EquipmentShowcaseSection'
import { useAnimatedCounter, useScrollReveal } from '../../utils/gsapScroll'
import SectionHeading from '../../components/common/SectionHeading'
import ProgramCard from '../../components/cards/ProgramCard'
import TrainerCard from '../../components/cards/TrainerCard'
import MembershipCard from '../../components/cards/MembershipCard'
import TestimonialCard from '../../components/cards/TestimonialCard'
import Button from '../../components/common/Button'
import Modal from '../../components/common/Modal'
import { FACILITIES, TESTIMONIALS } from '../../data/clubInfo'
import { getMedia } from '../../data/media'
import { useGymData } from '../../context/GymDataContext'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'

function HeroStat({ number, suffix, label }) {
  const val = useAnimatedCounter(number, 1.4, true)
  return (
    <div>
      <div className="font-display text-3xl sm:text-4xl font-extrabold text-[#C6FF00] leading-none">
        {val.toLocaleString()}
        {suffix}
      </div>
      <div className="text-[11px] uppercase tracking-[0.16em] text-zinc-400 mt-1">{label}</div>
    </div>
  )
}

export default function HomePage() {
  const { programs, boxingClasses, trainers, plans, bookQuickBoxingOrConsultation } = useGymData()
  const { user } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()

  const [selectedProgram, setSelectedProgram] = useState(null)
  const [selectedTrainer, setSelectedTrainer] = useState(null)
  const revealRef = useScrollReveal('[data-reveal]', [])

  const featuredPrograms = programs.slice(0, 4)
  const featuredBoxing = boxingClasses.slice(0, 3)
  const featuredTrainers = trainers.slice(0, 4)

  const handleBookConsultation = (trainer) => {
    bookQuickBoxingOrConsultation({
      memberName: user?.name || 'Guest Member',
      className: `Consultation w/ ${trainer.name}`,
      day: 'Upcoming Week',
      time: 'By Request',
      trainer: trainer.name,
      category: 'Consultation',
    })
    showToast(`Demo consultation requested with ${trainer.name}.`, 'success', 'Request Confirmed')
    setSelectedTrainer(null)
  }

  return (
    <div ref={revealRef} className="bg-[#080808] text-white">
      {/* 1. Clean Cinematic Hero with Kairo Vance CGI Portrait */}
      <section className="relative min-h-[92vh] pt-20 overflow-hidden bg-[#080808] grid-bg flex items-center">
        <div className="pointer-events-none absolute -top-24 left-[55%] -translate-x-1/2 w-[560px] h-[560px] rounded-full bg-[#C6FF00]/14 blur-[150px]" />
        <div className="pointer-events-none absolute bottom-0 right-0 w-[420px] h-[420px] rounded-full bg-[#F44336]/12 blur-[140px]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#C6FF00]/40 bg-[#C6FF00]/10 text-[11px] font-bold uppercase tracking-[0.22em] text-[#C6FF00]"
              >
                <span className="w-2 h-2 rounded-full bg-[#C6FF00] animate-pulse" />
                MR.GYM · International Fitness &amp; Boxing Club
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08 }}
              >
                <h1 className="font-display text-5xl sm:text-7xl xl:text-[84px] font-extrabold uppercase leading-[0.9] tracking-tight text-white">
                  BUILD STRONG.
                  <br />
                  <span className="text-[#F44336] text-crimson-glow">FIGHT HARD.</span>
                  <br />
                  <span className="text-[#C6FF00] text-lime-glow">NEVER QUIT.</span>
                </h1>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.16 }}
                className="text-base sm:text-lg text-zinc-300 max-w-lg leading-relaxed"
              >
                Transform your body. Build your strength. Become unstoppable. Train inside a world-class dark athletic club built for bodybuilding, power, and boxing.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.24 }}
                className="flex flex-wrap items-center gap-4 pt-1"
              >
                <Link to="/register">
                  <Button size="lg" icon={ArrowRight} iconPosition="right">
                    Join MR.GYM
                  </Button>
                </Link>
                <Link to="/programs">
                  <Button size="lg" variant="outline">
                    Explore Programs
                  </Button>
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.34 }}
                className="grid grid-cols-3 gap-4 pt-8 border-t border-white/10 max-w-lg"
              >
                <HeroStat number={2500} suffix="+" label="Active Members" />
                <HeroStat number={25} suffix="+" label="Pro Trainers" />
                <HeroStat number={10} suffix="+" label="Years Experience" />
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.12 }}
              className="lg:col-span-6"
            >
              <div className="relative rounded-3xl overflow-hidden border border-[#C6FF00]/30 lime-border-glow aspect-[4/5] max-h-[640px] mx-auto w-full bg-[#0e0e10]">
                <img
                  src={getMedia('charKairo')}
                  alt="Kairo Vance — MR.GYM Flagship Athlete"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/92 via-transparent to-[#080808]/20" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#C6FF00]">
                      MR.GYM Flagship Athlete
                    </div>
                    <div className="font-display text-3xl font-extrabold uppercase text-white leading-none mt-1">
                      Kairo Vance
                    </div>
                  </div>
                  <Link to="/boxing" className="shrink-0">
                    <Button variant="crimson" size="sm">
                      Boxing Arena
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Brand Marquee Strip */}
      <div className="border-y border-white/8 bg-[#0e0e0e] py-4 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-center lg:justify-between gap-x-8 gap-y-2 text-xs font-extrabold uppercase tracking-[0.26em] text-zinc-400">
          <span className="text-[#C6FF00]">Build Strong</span>
          <span>•</span>
          <span className="text-[#F44336]">Fight Hard</span>
          <span>•</span>
          <span className="text-white">Never Quit</span>
          <span className="hidden sm:inline">•</span>
          <span className="hidden sm:inline">Calibrated Iron</span>
          <span className="hidden md:inline">•</span>
          <span className="hidden md:inline">Pro Boxing Arena</span>
        </div>
      </div>

      {/* 3. Original Signature Athletes Roster */}
      <CharacterRosterSection />

      {/* 4. Featured Bodybuilding & Fitness Programs */}
      <section className="py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-reveal>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="Featured Programs"
            title="Bodybuilding &"
            accentWord="Fitness"
            description="Structured, coach-engineered training systems covering hypertrophy, fat loss, strength foundations, and peak athletic output."
          />
          <Link to="/programs" className="shrink-0">
            <Button variant="outline" icon={ArrowRight} iconPosition="right">
              All 12 Programs
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredPrograms.map((program) => (
            <ProgramCard key={program.id} program={program} onExplore={setSelectedProgram} />
          ))}
        </div>
      </section>

      {/* 5. Featured Boxing Arena Section */}
      <section className="py-20 lg:py-24 bg-[#0d0d0d] border-y border-white/8 relative overflow-hidden" data-reveal>
        <div className="absolute -right-40 top-10 w-[500px] h-[500px] rounded-full bg-[#F44336]/12 blur-[140px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden border border-[#F44336]/35 crimson-border-glow">
                <img
                  src={getMedia('boxing')}
                  alt="MR.GYM Boxing Arena"
                  className="w-full aspect-[4/3] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#F44336]">
                      <Swords className="w-3.5 h-3.5" />
                      Dedicated Arena
                    </span>
                    <div className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-white mt-0.5">
                      24 Heavy Bags · 20ft Pro Ring
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Combat Sports Academy"
                title="Boxing Training"
                accentWord="Club"
                accent="crimson"
                description="Choose non-contact Fitness Boxing for conditioning and skill, or progress into coach-supervised technical mitt work and protective-gear sparring."
              />

              <div className="mt-7 space-y-3">
                {featuredBoxing.map((cls) => (
                  <div
                    key={cls.id}
                    className="bg-[#161616] border border-white/8 hover:border-[#F44336]/50 rounded-2xl p-4 flex items-center justify-between gap-4 transition-colors"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-display text-xl font-bold uppercase text-white">{cls.name}</h3>
                        <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-[#F44336]/15 text-[#F44336]">
                          {cls.level}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-400 mt-1">
                        {cls.track} · {cls.duration} · Coach {cls.coach}
                      </p>
                    </div>
                    <Link to="/boxing" className="shrink-0">
                      <Button variant="outlineCrimson" size="sm">
                        View
                      </Button>
                    </Link>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/boxing">
                  <Button variant="crimson" icon={ArrowRight} iconPosition="right">
                    Enter Boxing Academy
                  </Button>
                </Link>
                <Link to="/schedule">
                  <Button variant="secondary">Boxing Timetable</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Matte Black Equipment Gallery */}
      <EquipmentShowcaseSection />

      {/* 7. Advanced Strength Training Spotlight */}
      <section className="py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-reveal>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <SectionHeading
              eyebrow="Progressive Performance"
              title="Advanced"
              accentWord="Strength Zone"
              description="Built for beginners establishing rock-solid form and seasoned lifters peaking heavy squat, bench, and deadlift totals."
            />
            <ul className="mt-6 space-y-3.5">
              {[
                { icon: Dumbbell, text: '18 calibrated competition racks & deadlift platforms' },
                { icon: Zap, text: 'Structured Beginner, Intermediate & Advanced training tracks' },
                { icon: ShieldCheck, text: 'On-floor certified strength coaches monitoring bar speed & form' },
                { icon: Trophy, text: 'Live personal progress tracking inside your member dashboard' },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-3 text-sm text-zinc-200">
                  <div className="w-8 h-8 rounded-lg bg-[#C6FF00]/12 border border-[#C6FF00]/25 text-[#C6FF00] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="pt-1.5">{text}</span>
                </li>
              ))}
            </ul>
            <Link to="/advanced-training" className="inline-block mt-8">
              <Button icon={ArrowRight} iconPosition="right">
                Explore Training Levels
              </Button>
            </Link>
          </div>
          <div className="lg:col-span-7 order-1 lg:order-2 grid grid-cols-2 gap-4">
            <motion.div whileHover={{ scale: 1.02 }} className="rounded-3xl overflow-hidden border border-white/10">
              <img src={getMedia('strength')} alt="Strength Training" className="w-full h-full object-cover aspect-[4/5]" />
            </motion.div>
            <motion.div whileHover={{ scale: 1.02 }} className="rounded-3xl overflow-hidden border border-white/10 mt-8">
              <img src={getMedia('conditioning')} alt="Conditioning Zone" className="w-full h-full object-cover aspect-[4/5]" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 8. Trainers Preview */}
      <section className="py-20 lg:py-24 bg-[#0d0d0d] border-y border-white/8" data-reveal>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="Coaching Staff"
              title="Elite"
              accentWord="Trainers"
              description="Certified strength specialists, physique prep coaches, conditioning experts, and former boxing champions."
            />
            <Link to="/trainers" className="shrink-0">
              <Button variant="outline" icon={ArrowRight} iconPosition="right">
                Meet All Trainers
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredTrainers.map((trainer) => (
              <TrainerCard
                key={trainer.id}
                trainer={trainer}
                onViewProfile={setSelectedTrainer}
                onBook={handleBookConsultation}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 9. Membership Preview */}
      <section className="py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-reveal>
        <SectionHeading
          eyebrow="Sample Demo Pricing"
          title="Choose Your"
          accentWord="Membership"
          description="Transparent tier structure engineered around your training commitment. Switch plans anytime inside the demo."
          align="center"
          className="mb-14"
        />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan) => (
            <MembershipCard
              key={plan.id}
              plan={plan}
              billing="monthly"
              onSelect={() => navigate('/membership', { state: { selectedPlan: plan.id } })}
            />
          ))}
        </div>
      </section>

      {/* 10. Testimonials */}
      <section className="py-20 lg:py-24 bg-[#0d0d0d] border-y border-white/8" data-reveal>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Member Stories"
            title="Real Grit."
            accentWord="Real Results."
            align="center"
            className="mb-12"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <TestimonialCard key={t.id} testimonial={t} />
            ))}
          </div>
        </div>
      </section>

      {/* 11. Gym Facilities Gallery */}
      <section className="py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-reveal>
        <SectionHeading
          eyebrow="World-Class Space"
          title="Club"
          accentWord="Facilities"
          description="Every square foot of MR.GYM is purpose-built with dark architectural lighting, pro flooring, and elite equipment."
          className="mb-12"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FACILITIES.map((fac) => (
            <div key={fac.title} className="group relative rounded-2xl overflow-hidden border border-white/10 aspect-[4/3]">
              <img
                src={getMedia(fac.imageKey)}
                alt={fac.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/95 via-[#080808]/35 to-transparent" />
              <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/75 border border-[#C6FF00]/35 text-[10px] font-bold uppercase tracking-wider text-[#C6FF00]">
                {fac.metric}
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="font-display text-xl font-bold uppercase text-white">{fac.title}</h3>
                <p className="text-xs text-zinc-300 mt-1 line-clamp-2">{fac.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 12. Final CTA */}
      <section className="pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto relative rounded-3xl overflow-hidden border border-[#C6FF00]/30 bg-gradient-to-r from-[#131809] via-[#121212] to-[#1a0d0c] p-8 sm:p-14 lg:p-16 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C6FF00]/12 border border-[#C6FF00]/30 text-[11px] font-bold uppercase tracking-[0.22em] text-[#C6FF00] mb-5">
            <Flame className="w-3.5 h-3.5" />
            Ready to Start?
          </div>
          <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold uppercase text-white leading-[0.94]">
            BUILD STRONG. <span className="text-[#F44336]">FIGHT HARD.</span>{' '}
            <span className="text-[#C6FF00]">NEVER QUIT.</span>
          </h2>
          <p className="mt-5 text-zinc-300 max-w-xl mx-auto text-sm sm:text-base">
            Create your free demo member account to unlock class bookings, boxing round tracking, workout analytics, and personalized plans.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/register">
              <Button size="lg" icon={ArrowRight} iconPosition="right">
                Join MR.GYM Today
              </Button>
            </Link>
            <Link to="/login">
              <Button size="lg" variant="secondary">
                Try Demo Dashboards
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Program Quick View Modal */}
      <Modal
        isOpen={Boolean(selectedProgram)}
        onClose={() => setSelectedProgram(null)}
        title={selectedProgram?.name}
        subtitle={`${selectedProgram?.category} · ${selectedProgram?.level} · ${selectedProgram?.duration}`}
        footer={
          <>
            <Button variant="secondary" onClick={() => setSelectedProgram(null)}>
              Close
            </Button>
            <Button
              onClick={() => {
                setSelectedProgram(null)
                navigate('/schedule')
              }}
            >
              View Class Schedule
            </Button>
          </>
        }
      >
        {selectedProgram && (
          <div className="space-y-4">
            <img
              src={getMedia(selectedProgram.imageKey)}
              alt={selectedProgram.name}
              className="w-full h-56 object-cover rounded-xl border border-white/10"
            />
            <p className="text-sm text-zinc-300 leading-relaxed">{selectedProgram.shortDesc}</p>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-[#121212] border border-white/8 rounded-xl p-3">
                <div className="text-zinc-500 uppercase">Frequency</div>
                <div className="text-white font-bold mt-0.5">{selectedProgram.sessionsPerWeek} sessions / week</div>
              </div>
              <div className="bg-[#121212] border border-white/8 rounded-xl p-3">
                <div className="text-zinc-500 uppercase">Lead Coach</div>
                <div className="text-[#C6FF00] font-bold mt-0.5">{selectedProgram.coach}</div>
              </div>
            </div>
            <ul className="space-y-2">
              {(selectedProgram.highlights || []).map((h) => (
                <li key={h} className="flex items-center gap-2 text-sm text-zinc-200">
                  <CheckCircle2 className="w-4 h-4 text-[#C6FF00]" />
                  {h}
                </li>
              ))}
            </ul>
          </div>
        )}
      </Modal>

      {/* Trainer Profile Modal */}
      <Modal
        isOpen={Boolean(selectedTrainer)}
        onClose={() => setSelectedTrainer(null)}
        title={selectedTrainer?.name}
        subtitle={selectedTrainer?.role}
        footer={
          <>
            <Button variant="secondary" onClick={() => setSelectedTrainer(null)}>
              Close
            </Button>
            <Button onClick={() => handleBookConsultation(selectedTrainer)}>Book Consultation</Button>
          </>
        }
      >
        {selectedTrainer && (
          <div className="flex flex-col sm:flex-row gap-5">
            <img
              src={getMedia(selectedTrainer.imageKey)}
              alt={selectedTrainer.name}
              className="w-full sm:w-44 h-44 object-cover rounded-xl border border-white/10 shrink-0"
            />
            <div className="space-y-3 text-sm text-zinc-300">
              <p>{selectedTrainer.bio}</p>
              <div className="text-xs text-zinc-400">
                <strong className="text-white">Experience:</strong> {selectedTrainer.experience} years ·{' '}
                <strong className="text-white">Availability:</strong> {selectedTrainer.availability}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {selectedTrainer.certifications.map((c) => (
                  <span key={c} className="px-2.5 py-1 rounded-full bg-[#C6FF00]/12 text-[#C6FF00] text-[11px] font-semibold">
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
