import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Calendar, CheckCircle2, Clock, Gauge, UserCheck } from 'lucide-react'
import SectionHeading from '../../components/common/SectionHeading'
import Button from '../../components/common/Button'
import { TRAINING_LEVELS } from '../../data/programs'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'

export default function AdvancedTrainingPage() {
  const [selectedLevelId, setSelectedLevelId] = useState('intermediate')
  const { user, updateProfile, isAuthenticated } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()

  const handleStartTraining = (level) => {
    if (isAuthenticated) {
      updateProfile({ trainingLevel: level.name })
      showToast(`Your active training track is now set to ${level.name}.`, 'success', 'Track Updated')
      navigate('/dashboard')
    } else {
      showToast(`Selected ${level.name} track. Sign in or create a demo account to save progress.`, 'info', 'Start Training')
      navigate('/register', { state: { trainingLevel: level.name } })
    }
  }

  return (
    <div className="bg-[#080808] text-white pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Structured Progression"
          title="Advanced"
          accentWord="Training Levels"
          description="Pick the exact progression tier that matches your current base—complete with weekly schedules, exercise categories, trainer recommendations, and progress tracking."
        />

        {/* Quick Level Selector Pills */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
          {TRAINING_LEVELS.map((lvl) => {
            const active = selectedLevelId === lvl.id
            const isCrimson = lvl.accent === 'crimson'
            return (
              <button
                key={lvl.id}
                type="button"
                onClick={() => setSelectedLevelId(lvl.id)}
                className={`text-left rounded-2xl p-5 border transition-all cursor-pointer ${
                  active
                    ? isCrimson
                      ? 'bg-[#1b1010] border-[#F44336]'
                      : 'bg-[#181f0d] border-[#C6FF00]'
                    : 'bg-[#141414] border-white/8 hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[10px] font-bold uppercase tracking-[0.2em] ${
                      isCrimson ? 'text-[#F44336]' : 'text-[#C6FF00]'
                    }`}
                  >
                    {lvl.badge}
                  </span>
                  {user?.trainingLevel === lvl.name && (
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-white/10 text-white">
                      Active
                    </span>
                  )}
                </div>
                <div className="font-display text-3xl font-extrabold uppercase text-white mt-2">
                  {lvl.name}
                </div>
                <div className="text-xs text-zinc-400 mt-1">
                  Difficulty {lvl.difficulty} · {lvl.frequency}
                </div>
              </button>
            )
          })}
        </div>

        {/* Full 3-Level Breakdown Cards */}
        <div className="mt-12 space-y-8">
          {TRAINING_LEVELS.map((lvl) => {
            const isCrimson = lvl.accent === 'crimson'
            const highlight = selectedLevelId === lvl.id
            const accentText = isCrimson ? 'text-[#F44336]' : 'text-[#C6FF00]'
            const barColor = isCrimson ? 'bg-[#F44336]' : 'bg-[#C6FF00]'

            return (
              <article
                key={lvl.id}
                className={`rounded-3xl border p-6 sm:p-8 lg:p-10 transition-colors ${
                  highlight
                    ? isCrimson
                      ? 'bg-[#151010] border-[#F44336]/55'
                      : 'bg-[#14170f] border-[#C6FF00]/55'
                    : 'bg-[#141414] border-white/8'
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-5 space-y-5">
                    <div>
                      <span className={`text-xs font-bold uppercase tracking-[0.22em] ${accentText}`}>
                        {lvl.badge}
                      </span>
                      <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase text-white mt-1">
                        {lvl.name} Track
                      </h2>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div className="bg-[#0e0e0e] border border-white/8 rounded-xl p-3">
                        <Gauge className={`w-4 h-4 ${accentText} mb-1`} />
                        <div className="text-white font-bold">{lvl.difficulty}</div>
                        <div className="text-zinc-500">Workout Difficulty</div>
                      </div>
                      <div className="bg-[#0e0e0e] border border-white/8 rounded-xl p-3">
                        <Clock className={`w-4 h-4 ${accentText} mb-1`} />
                        <div className="text-white font-bold">{lvl.duration}</div>
                        <div className="text-zinc-500">{lvl.frequency}</div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2.5">
                        Exercise Categories Included
                      </h3>
                      <ul className="space-y-2">
                        {lvl.categories.map((cat) => (
                          <li key={cat} className="flex items-center gap-2 text-sm text-zinc-200">
                            <CheckCircle2 className={`w-4 h-4 shrink-0 ${accentText}`} />
                            <span>{cat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-[#0e0e0e] border border-white/8 rounded-xl p-4 text-xs text-zinc-300">
                      <div className="flex items-center gap-2 font-bold text-white uppercase tracking-wider mb-1">
                        <UserCheck className={`w-4 h-4 ${accentText}`} />
                        Coach Recommendation · {lvl.recommendedCoach}
                      </div>
                      {lvl.recommendation}
                    </div>

                    <Button
                      variant={isCrimson ? 'crimson' : 'primary'}
                      icon={ArrowRight}
                      iconPosition="right"
                      onClick={() => handleStartTraining(lvl)}
                    >
                      Start {lvl.name} Training
                    </Button>
                  </div>

                  <div className="lg:col-span-7 flex flex-col justify-between gap-6">
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-4 flex items-center gap-2">
                        <Calendar className={`w-4 h-4 ${accentText}`} />
                        Recommended Weekly Schedule
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {lvl.weeklySchedule.map((item) => (
                          <div
                            key={item.day}
                            className="bg-[#0e0e0e] border border-white/8 rounded-xl p-4 flex items-start gap-3"
                          >
                            <span
                              className={`font-display text-xl font-extrabold uppercase w-12 shrink-0 ${accentText}`}
                            >
                              {item.day}
                            </span>
                            <span className="text-sm text-zinc-200 leading-snug">{item.focus}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-[#0e0e0e] border border-white/8 rounded-2xl p-5">
                      <div className="flex items-center justify-between text-xs mb-2">
                        <span className="font-bold uppercase tracking-wider text-zinc-300">
                          Block Progress Milestone ({lvl.completionTarget} sessions)
                        </span>
                        <span className={`font-bold ${accentText}`}>
                          {user?.trainingLevel === lvl.name ? 'Active Track · 45%' : 'Ready to Begin'}
                        </span>
                      </div>
                      <div className="h-2.5 rounded-full bg-white/8 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${barColor}`}
                          style={{ width: user?.trainingLevel === lvl.name ? '45%' : '12%' }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </div>
  )
}
