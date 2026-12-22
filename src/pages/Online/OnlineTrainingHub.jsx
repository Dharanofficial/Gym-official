import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Dumbbell, Flame, PlayCircle, Scale, Swords, Video } from 'lucide-react'
import SectionHeading from '../../components/common/SectionHeading'
import Button from '../../components/common/Button'
import { getMedia } from '../../data/media'

export default function OnlineTrainingHub() {
  return (
    <div className="bg-[#080808] text-white pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Train From Home or The Gym"
          title="MR.GYM"
          accentWord="Online Platform"
          description="One unified transformation ecosystem connecting structured online boxing education, sustainable Indian-friendly weight-loss coaching, live virtual classes, and progress analytics."
          align="center"
        />

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Online Boxing Academy Card */}
          <article className="bg-[#151010] border border-[#F44336]/40 rounded-3xl overflow-hidden flex flex-col">
            <div className="relative h-64 overflow-hidden">
              <img
                src={getMedia('charRafael')}
                alt="Online Boxing Academy"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#151010] via-[#151010]/30 to-transparent" />
              <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/75 border border-[#F44336]/40 text-[10px] font-bold uppercase tracking-[0.2em] text-[#F44336]">
                <Swords className="w-3.5 h-3.5" />
                Online Boxing Academy
              </span>
            </div>
            <div className="p-7 flex-1 flex flex-col justify-between">
              <div>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-white">
                  Train Like a Champion. <span className="text-[#F44336]">Fight With Confidence.</span>
                </h2>
                <p className="text-sm text-zinc-300 mt-3 leading-relaxed">
                  Structured Beginner to Advanced boxing curricula, step-by-step video lesson library, live virtual classrooms, and personal coach feedback.
                </p>
                <ul className="mt-5 space-y-2 text-sm text-zinc-200">
                  {[
                    '10+ step-by-step video lessons & Continue Watching',
                    'Live virtual boxing timetable & booking demo',
                    'Safety guides & proper hand-wrapping routines',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#F44336] shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/online-boxing">
                  <Button variant="crimson" icon={ArrowRight} iconPosition="right">
                    Open Boxing Academy
                  </Button>
                </Link>
                <Link to="/online-boxing/lessons">
                  <Button variant="outlineCrimson" icon={PlayCircle}>
                    Video Lessons
                  </Button>
                </Link>
              </div>
            </div>
          </article>

          {/* Online Weight Loss Program Card */}
          <article className="bg-[#12160c] border border-[#C6FF00]/40 rounded-3xl overflow-hidden flex flex-col">
            <div className="relative h-64 overflow-hidden">
              <img
                src={getMedia('charKairo')}
                alt="Online Weight Loss Program"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#12160c] via-[#12160c]/30 to-transparent" />
              <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/75 border border-[#C6FF00]/40 text-[10px] font-bold uppercase tracking-[0.2em] text-[#C6FF00]">
                <Scale className="w-3.5 h-3.5" />
                Online Weight Loss Program
              </span>
            </div>
            <div className="p-7 flex-1 flex flex-col justify-between">
              <div>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-white">
                  Your Transformation <span className="text-[#C6FF00]">Starts Today.</span>
                </h2>
                <p className="text-sm text-zinc-300 mt-3 leading-relaxed">
                  Sustainable home and gym fat-loss plans, multi-step fitness assessment, Indian meal &amp; nutrition planner, hydration tracking, and progress analytics.
                </p>
                <ul className="mt-5 space-y-2 text-sm text-zinc-200">
                  {[
                    '5 Home & Gym transformation tracks',
                    'Indian Veg / Non-Veg / Vegan / Eggetarian meal planner',
                    'Workout & rest timers, BMI & calorie estimation tools',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#C6FF00] shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/online-weight-loss">
                  <Button icon={ArrowRight} iconPosition="right">
                    Start Transformation
                  </Button>
                </Link>
                <Link to="/online-weight-loss/nutrition">
                  <Button variant="outline">Meal Planner</Button>
                </Link>
              </div>
            </div>
          </article>
        </div>

        {/* Highlights Bar */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: Video, label: 'On-Demand Lessons', val: 'Search, bookmark & track progress' },
            { icon: Dumbbell, label: 'Hybrid Plans', val: 'Home no-equipment & gym floor' },
            { icon: Flame, label: 'Sustainable Habits', val: 'Balanced Indian nutrition guidance' },
            { icon: Swords, label: 'Role Dashboards', val: 'Member, Trainer, Coach & Admin' },
          ].map(({ icon: Icon, label, val }) => (
            <div key={label} className="bg-[#141414] border border-white/8 rounded-2xl p-5">
              <Icon className="w-5 h-5 text-[#C6FF00] mb-3" />
              <div className="font-display text-xl font-bold uppercase text-white">{label}</div>
              <p className="text-xs text-zinc-400 mt-1">{val}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link to="/online-membership">
            <Button size="lg" icon={ArrowRight} iconPosition="right">
              Compare Online Plans (From ₹999/mo)
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
