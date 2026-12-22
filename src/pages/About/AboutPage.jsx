import { Link } from 'react-router-dom'
import { Award, CheckCircle2, ShieldCheck, Target, Trophy, Users } from 'lucide-react'
import HeroSection from '../../components/common/HeroSection'
import SectionHeading from '../../components/common/SectionHeading'
import Button from '../../components/common/Button'
import { CLUB_INFO, FACILITIES } from '../../data/clubInfo'
import { getMedia } from '../../data/media'

export default function AboutPage() {
  return (
    <div className="bg-[#080808] text-white">
      <HeroSection
        image={getMedia('bodybuilding')}
        eyebrow="About MR.GYM"
        title="FORGED FOR"
        accentText="REAL ATHLETES."
        description="Founded over a decade ago to unite serious bodybuilding, evidence-based strength training, and authentic boxing coaching under one uncompromising roof."
        primaryCta={{ label: 'View Membership Plans', to: '/membership' }}
        secondaryCta={{ label: 'Meet Our Coaches', to: '/trainers' }}
        minHeight="min-h-[68vh]"
      />

      {/* Brand Story + Mission & Vision */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-5">
            <SectionHeading
              eyebrow="Our Story"
              title="Where Iron Meets"
              accentWord="The Ring"
              description="MR.GYM began with six power racks, four heavy bags, and a relentless vision: create an international-caliber club where everyday lifters and competitive fighters share the same world-class environment."
            />
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              Today, our flagship training floor welcomes over 2,500 members across dedicated zones for Olympic lifting, bodybuilding hypertrophy, curved-treadmill cardio, sprint turf conditioning, and a competition-spec boxing arena supervised by veteran cornermen.
            </p>
            <div className="grid grid-cols-3 gap-4 pt-4">
              {CLUB_INFO.stats.map((s) => (
                <div key={s.label} className="bg-[#151515] border border-white/8 rounded-2xl p-4">
                  <div className="font-display text-3xl font-extrabold text-[#C6FF00]">{s.value}</div>
                  <div className="text-[11px] uppercase tracking-wider text-zinc-400 mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="bg-[#161616] border border-[#C6FF00]/25 rounded-2xl p-6 flex flex-col justify-between">
              <Target className="w-8 h-8 text-[#C6FF00] mb-4" />
              <div>
                <h3 className="font-display text-2xl font-bold uppercase text-white">Our Mission</h3>
                <p className="text-sm text-zinc-400 mt-2 leading-relaxed">
                  Deliver elite coaching, calibrated equipment, and disciplined community accountability so every member builds lasting strength, stamina, and confidence.
                </p>
              </div>
            </div>
            <div className="bg-[#161616] border border-[#F44336]/30 rounded-2xl p-6 flex flex-col justify-between">
              <Trophy className="w-8 h-8 text-[#F44336] mb-4" />
              <div>
                <h3 className="font-display text-2xl font-bold uppercase text-white">Our Vision</h3>
                <p className="text-sm text-zinc-400 mt-2 leading-relaxed">
                  Set the international benchmark for hybrid fitness and combat clubs—merging pro-grade athletic spaces with smart digital performance tracking.
                </p>
              </div>
            </div>
            <div className="sm:col-span-2 bg-[#161616] border border-white/10 rounded-2xl p-6">
              <h3 className="font-display text-xl font-bold uppercase text-white mb-4 flex items-center gap-2">
                <Award className="w-5 h-5 text-[#C6FF00]" /> Club Achievements (Sample Milestones)
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                {[
                  { num: '420+', label: 'Body Transformations' },
                  { num: '18', label: 'Regional Boxing Titles' },
                  { num: '4.9/5', label: 'Member Satisfaction' },
                  { num: '24/7', label: 'Premium Access' },
                ].map((m) => (
                  <div key={m.label} className="bg-[#101010] rounded-xl p-3 border border-white/6">
                    <div className="font-display text-2xl font-extrabold text-white">{m.num}</div>
                    <div className="text-[11px] text-zinc-400 mt-0.5">{m.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="py-20 bg-[#0d0d0d] border-y border-white/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Every Zone Engineered"
            title="Professional"
            accentWord="Facilities"
            description="From competition lifting platforms and dedicated hypertrophy machines to a 20ft boxing ring and private PT suites."
            className="mb-12"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FACILITIES.map((fac) => (
              <div key={fac.title} className="bg-[#161616] border border-white/8 rounded-2xl overflow-hidden flex flex-col">
                <div className="relative aspect-[16/10]">
                  <img src={getMedia(fac.imageKey)} alt={fac.title} className="w-full h-full object-cover" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/75 border border-[#C6FF00]/35 text-[10px] font-bold uppercase tracking-wider text-[#C6FF00]">
                    {fac.metric}
                  </span>
                </div>
                <div className="p-5 flex-1">
                  <h3 className="font-display text-2xl font-bold uppercase text-white">{fac.title}</h3>
                  <p className="text-sm text-zinc-400 mt-2 leading-relaxed">{fac.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose MR.GYM */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="The Difference" title="Why Choose" accentWord="MR.GYM?" align="center" className="mb-12" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: ShieldCheck,
              title: 'Safety & Proper Supervision',
              desc: 'Clear separation between non-contact boxing fitness and supervised sparring, paired with strict equipment maintenance checks.',
            },
            {
              icon: Users,
              title: 'Zero-Ego High-Standard Culture',
              desc: 'Beginners and competitive lifters train side by side with active floor coaching, clear etiquette, and motivating energy.',
            },
            {
              icon: CheckCircle2,
              title: 'Measurable Digital Progress',
              desc: 'Track lifts, round output, BMI, calorie targets, and class attendance seamlessly inside the MR.GYM member dashboard.',
            },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-[#161616] border border-white/8 rounded-2xl p-6">
              <div className="w-11 h-11 rounded-xl bg-[#C6FF00]/12 border border-[#C6FF00]/25 text-[#C6FF00] flex items-center justify-center mb-4">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="font-display text-2xl font-bold uppercase text-white">{title}</h3>
              <p className="text-sm text-zinc-400 mt-2 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/register">
            <Button size="lg">Join MR.GYM Today</Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
