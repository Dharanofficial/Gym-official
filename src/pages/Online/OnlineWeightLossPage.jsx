import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  CheckCircle2,
  Droplets,
  Info,
  MessageSquare,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Send,
  ShieldCheck,
  Timer,
  Trash2,
} from 'lucide-react'
import HeroSection from '../../components/common/HeroSection'
import SectionHeading from '../../components/common/SectionHeading'
import SearchBar from '../../components/common/SearchBar'
import InputField from '../../components/common/InputField'
import Button from '../../components/common/Button'
import ProgressChart from '../../components/common/ProgressChart'
import PhotoUpload from '../../components/forms/PhotoUpload'
import {
  INDIAN_FOOD_LIBRARY,
  MEAL_PREFERENCES,
  WEIGHT_LOSS_PROGRAMS,
} from '../../data/weightLoss'
import { getMedia } from '../../data/media'
import { useOnlinePlatform } from '../../context/OnlinePlatformContext'
import { useGymData } from '../../context/GymDataContext'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { calculateBMI, calculateCalories, formatDate } from '../../utils/helpers'

const PREF_OPTIONS = [
  'Home Workout',
  'Gym Workout',
  'Boxing Fitness',
  'Weight Training',
  'Cardio Training',
  'Mixed Fitness',
]

export default function OnlineWeightLossPage({ initialSection = '' }) {
  const {
    assessment,
    setAssessment,
    weeklyPlan,
    toggleWorkoutDone,
    weightEntries,
    addWeightEntry,
    deleteWeightEntry,
    progressPhotos,
    addProgressPhoto,
    deleteProgressPhoto,
    waterGlasses,
    setWaterGlasses,
    mealLog,
    addMealToLog,
    removeMealFromLog,
    dietPrefs,
    setDietPrefs,
    coachMessages,
    sendCoachMessage,
  } = useOnlinePlatform()
  const { trainers } = useGymData()
  const { user } = useAuth()
  const { showToast } = useToast()

  // Multi-step assessment
  const [step, setStep] = useState(1)
  const [assessSaved, setAssessSaved] = useState(false)

  // Nutrition search & filter
  const [foodSearch, setFoodSearch] = useState('')
  const [prefFilter, setPrefFilter] = useState(dietPrefs.preference || 'All')

  // Weight entry form
  const [weightForm, setWeightForm] = useState({ weight: '', waist: '', note: '' })
  const [photoConsent, setPhotoConsent] = useState(false)

  // Workout / Rest Timer
  const [timerSec, setTimerSec] = useState(60)
  const [timerRunning, setTimerRunning] = useState(false)

  // Demo Coach Message
  const [chatInput, setChatInput] = useState('')

  useEffect(() => {
    if (!initialSection) return
    const el = document.getElementById(initialSection)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [initialSection])

  useEffect(() => {
    if (!timerRunning) return undefined
    const id = setInterval(() => {
      setTimerSec((prev) => {
        if (prev <= 1) {
          setTimerRunning(false)
          showToast('Timer complete! Take a breath or begin next set.', 'success', 'Timer Done')
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(id)
  }, [timerRunning, showToast])

  const filteredFoods = useMemo(() => {
    return INDIAN_FOOD_LIBRARY.filter((f) => {
      const mPref = prefFilter === 'All' || f.pref === prefFilter
      const mSearch =
        !foodSearch.trim() ||
        f.name.toLowerCase().includes(foodSearch.toLowerCase()) ||
        f.slot.toLowerCase().includes(foodSearch.toLowerCase())
      return mPref && mSearch
    })
  }, [foodSearch, prefFilter])

  const mealTotals = useMemo(
    () =>
      mealLog.reduce(
        (acc, m) => ({
          calories: acc.calories + Number(m.calories || 0),
          protein: acc.protein + Number(m.protein || 0),
          carbs: acc.carbs + Number(m.carbs || 0),
          fat: acc.fat + Number(m.fat || 0),
          fibre: acc.fibre + Number(m.fibre || 0),
        }),
        { calories: 0, protein: 0, carbs: 0, fat: 0, fibre: 0 }
      ),
    [mealLog]
  )

  const bmi = calculateBMI(assessment.currentWeightKg, assessment.heightCm)
  const cal = calculateCalories({
    weightKg: assessment.currentWeightKg,
    heightCm: assessment.heightCm,
    age: assessment.age,
    gender: 'male',
    activityFactor: assessment.daysPerWeek >= 5 ? 1.55 : 1.375,
    goal: 'cut',
  })
  const waterLitres = ((Number(assessment.currentWeightKg || 70) * 35) / 1000).toFixed(1)

  const startWeight = weightEntries[0]?.weight ?? assessment.currentWeightKg
  const currentWeight = weightEntries[weightEntries.length - 1]?.weight ?? assessment.currentWeightKg
  const weightChartData = weightEntries.map((e) => ({ date: e.date.slice(5), weight: e.weight }))

  const recommendedProgram =
    assessment.experience === 'Advanced'
      ? WEIGHT_LOSS_PROGRAMS[2]
      : assessment.location?.toLowerCase().includes('home only')
        ? WEIGHT_LOSS_PROGRAMS[3]
        : assessment.experience === 'Beginner'
          ? WEIGHT_LOSS_PROGRAMS[0]
          : WEIGHT_LOSS_PROGRAMS[1]

  const nutritionCoaches = trainers.filter(
    (t) => t.category === 'Nutrition Coaches' || t.category === 'Cardio Trainers'
  )

  const togglePref = (pref) => {
    const exists = assessment.preferences.includes(pref)
    setAssessment({
      ...assessment,
      preferences: exists
        ? assessment.preferences.filter((p) => p !== pref)
        : [...assessment.preferences, pref],
    })
  }

  return (
    <div className="bg-[#080808] text-white">
      {/* Hero */}
      <HeroSection
        image={getMedia('conditioning')}
        eyebrow="MR.GYM Online Weight Loss & Transformation"
        title="YOUR TRANSFORMATION"
        accentText="STARTS TODAY."
        description="Build healthier habits, improve your fitness, and work towards your personal goals with structured home & gym workouts and practical Indian nutrition guidance."
        primaryCta={{ label: 'Start My Transformation', to: '#assessment' }}
        secondaryCta={{ label: 'Explore Weight Loss Plans', to: '#wl-programs' }}
        accent="lime"
        minHeight="min-h-[82vh]"
        stats={[
          { value: '5 Tracks', label: 'Home & Gym Plans' },
          { value: '4 Diets', label: 'Veg / Non-Veg / Vegan / Egg' },
          { value: '24/7', label: 'Progress Dashboard' },
        ]}
      />

      {/* A. 5 Weight Loss Programs */}
      <section id="wl-programs" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <SectionHeading
          eyebrow="Structured Tracks"
          title="Weight Loss &"
          accentWord="Fitness Programs"
          description="Pick the plan aligned to your experience, home vs. gym space, and weekly recovery window."
          className="mb-10"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WEIGHT_LOSS_PROGRAMS.map((prog) => (
            <article key={prog.id} className="bg-[#151515] border border-white/10 hover:border-[#C6FF00]/45 rounded-2xl p-6 flex flex-col justify-between transition-colors">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-1 rounded-full bg-[#C6FF00]/12 text-[#C6FF00] text-[10px] font-bold uppercase tracking-wider">
                    {prog.level}
                  </span>
                  <span className="text-[11px] text-zinc-400">{prog.location}</span>
                </div>
                <h3 className="font-display text-2xl font-extrabold uppercase text-white">{prog.name}</h3>
                <p className="text-xs text-zinc-400 mt-1">{prog.duration} · {prog.sessionTime}</p>
                <p className="text-sm text-zinc-300 mt-3 leading-relaxed">{prog.summary}</p>
                <div className="mt-4 text-xs text-zinc-400 space-y-1 bg-[#101010] border border-white/6 rounded-xl p-3">
                  <div><strong className="text-white">Equipment:</strong> {prog.equipment}</div>
                  <div><strong className="text-white">Rest Days:</strong> {prog.restDays}</div>
                </div>
                <ul className="mt-4 space-y-1.5 text-xs text-zinc-200">
                  {prog.exercises.map((ex) => (
                    <li key={ex} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#C6FF00] shrink-0" />
                      {ex}
                    </li>
                  ))}
                </ul>
              </div>
              <Button
                className="mt-5"
                fullWidth
                onClick={() => {
                  setAssessment({ ...assessment, experience: prog.level })
                  showToast(`${prog.name} selected as your demo focus track.`, 'success', 'Program Started')
                }}
              >
                Start Program
              </Button>
            </article>
          ))}
        </div>
      </section>

      {/* B. Multi-Step Personalized Assessment */}
      <section id="assessment" className="py-20 bg-[#0d0d0d] border-y border-white/8 scroll-mt-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Multi-Step Onboarding"
            title="Personalized"
            accentWord="Fitness Assessment"
            description="Generate a sample workout recommendation based on your schedule and preferences. We never assume a target weight or prescribe restrictive diets."
            className="mb-8"
          />

          <div className="bg-[#151515] border border-white/10 rounded-3xl p-6 sm:p-8">
            <div className="flex items-center gap-2 mb-6">
              {[1, 2, 3].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStep(s)}
                  className={`flex-1 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors ${
                    step === s ? 'bg-[#C6FF00] text-[#080808]' : 'bg-[#101010] text-zinc-400 hover:text-white'
                  }`}
                >
                  Step {s}: {s === 1 ? 'Body Profile' : s === 2 ? 'Schedule' : 'Preferences'}
                </button>
              ))}
            </div>

            {step === 1 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <InputField label="Full Name" value={assessment.name} onChange={(e) => setAssessment({ ...assessment, name: e.target.value })} />
                <InputField label="Age" type="number" value={assessment.age} onChange={(e) => setAssessment({ ...assessment, age: e.target.value })} />
                <InputField label="Height (cm)" type="number" value={assessment.heightCm} onChange={(e) => setAssessment({ ...assessment, heightCm: e.target.value })} />
                <InputField label="Current Weight (kg)" type="number" value={assessment.currentWeightKg} onChange={(e) => setAssessment({ ...assessment, currentWeightKg: e.target.value })} />
                <InputField label="Optional Target Weight (kg)" type="number" placeholder="Leave blank if undecided" value={assessment.targetWeightKg} onChange={(e) => setAssessment({ ...assessment, targetWeightKg: e.target.value })} />
                <InputField label="Fitness Experience" as="select" value={assessment.experience} onChange={(e) => setAssessment({ ...assessment, experience: e.target.value })} options={['Beginner', 'Intermediate', 'Advanced']} />
              </div>
            )}

            {step === 2 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InputField label="Preferred Training Location" as="select" value={assessment.location} onChange={(e) => setAssessment({ ...assessment, location: e.target.value })} options={['Home Only', 'Gym Floor', 'Hybrid (Home + Gym)']} />
                <InputField label="Available Days / Week" type="number" min="2" max="7" value={assessment.daysPerWeek} onChange={(e) => setAssessment({ ...assessment, daysPerWeek: Number(e.target.value) })} />
                <InputField label="Daily Workout Duration (min)" type="number" min="15" max="120" value={assessment.dailyMinutes} onChange={(e) => setAssessment({ ...assessment, dailyMinutes: Number(e.target.value) })} />
                <InputField label="Equipment Available" value={assessment.equipment} onChange={(e) => setAssessment({ ...assessment, equipment: e.target.value })} />
                <InputField className="sm:col-span-2" label="Relevant Exercise Limitations (Optional)" value={assessment.limitations} onChange={(e) => setAssessment({ ...assessment, limitations: e.target.value })} />
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <div className="text-xs font-bold uppercase tracking-wider text-zinc-400">Select Training Preferences</div>
                <div className="flex flex-wrap gap-2.5">
                  {PREF_OPTIONS.map((pref) => {
                    const active = assessment.preferences.includes(pref)
                    return (
                      <button
                        key={pref}
                        type="button"
                        onClick={() => togglePref(pref)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border cursor-pointer transition-colors ${
                          active ? 'bg-[#C6FF00] text-[#080808] border-[#C6FF00]' : 'bg-[#101010] text-zinc-300 border-white/10'
                        }`}
                      >
                        {pref}
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            <div className="mt-6 pt-5 border-t border-white/8 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-zinc-400">
                Sample Recommendation: <strong className="text-[#C6FF00]">{recommendedProgram.name}</strong> ({assessment.daysPerWeek} days · {assessment.dailyMinutes} min)
              </div>
              <div className="flex items-center gap-2">
                {step > 1 && (
                  <Button variant="secondary" size="sm" onClick={() => setStep(step - 1)}>
                    Back
                  </Button>
                )}
                {step < 3 ? (
                  <Button size="sm" onClick={() => setStep(step + 1)}>
                    Next Step
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    onClick={() => {
                      setAssessSaved(true)
                      showToast(`Assessment saved! Recommended: ${recommendedProgram.name}.`, 'success', 'Assessment Complete')
                    }}
                  >
                    Save Assessment
                  </Button>
                )}
              </div>
            </div>
            {assessSaved && (
              <div className="mt-4 p-3.5 rounded-xl bg-[#C6FF00]/12 border border-[#C6FF00]/30 text-xs text-[#C6FF00]">
                Saved locally! Based on your editable profile, we suggest starting with <strong>{recommendedProgram.name}</strong>. Adjust anytime.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* C. Weekly Workout Planner + Timer */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            <SectionHeading eyebrow="Flexible Weekly Split" title="Workout" accentWord="Planner" className="mb-6" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {weeklyPlan.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => {
                    toggleWorkoutDone(d.id)
                    showToast(`${d.day} marked ${d.done ? 'pending' : 'complete'}!`, 'success')
                  }}
                  className={`text-left rounded-2xl p-4 border transition-colors cursor-pointer flex items-start justify-between gap-3 ${
                    d.done ? 'bg-[#171e0d] border-[#C6FF00]/50' : 'bg-[#151515] border-white/8 hover:border-white/25'
                  }`}
                >
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C6FF00]">{d.day}</div>
                    <div className="font-display text-xl font-bold uppercase text-white mt-0.5">{d.title}</div>
                    <p className="text-xs text-zinc-400 mt-1">{d.focus}</p>
                  </div>
                  <CheckCircle2 className={`w-5 h-5 shrink-0 ${d.done ? 'text-[#C6FF00]' : 'text-zinc-600'}`} />
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 bg-[#151515] border border-white/10 rounded-3xl p-6 text-center space-y-4">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C6FF00]">
              <Timer className="w-4 h-4" /> Workout / Rest Timer
            </div>
            <div className="font-display text-7xl font-extrabold text-white tabular-nums">
              {String(Math.floor(timerSec / 60)).padStart(2, '0')}:{String(timerSec % 60).padStart(2, '0')}
            </div>
            <div className="flex justify-center gap-2">
              {[30, 60, 90, 180].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    setTimerRunning(false)
                    setTimerSec(s)
                  }}
                  className="px-2.5 py-1 rounded-lg bg-[#101010] border border-white/10 text-xs font-semibold text-zinc-300 hover:border-[#C6FF00] cursor-pointer"
                >
                  {s >= 60 ? `${s / 60}m` : `${s}s`}
                </button>
              ))}
            </div>
            <div className="flex justify-center gap-3 pt-2">
              <Button size="sm" icon={timerRunning ? Pause : Play} onClick={() => setTimerRunning((r) => !r)}>
                {timerRunning ? 'Pause' : 'Start'}
              </Button>
              <Button size="sm" variant="secondary" icon={RotateCcw} onClick={() => { setTimerRunning(false); setTimerSec(60) }}>
                Reset
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* D. Online Indian Nutrition & Meal Planner */}
      <section id="nutrition" className="py-20 bg-[#0d0d0d] border-y border-white/8 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Balanced Sustainable Eating"
            title="Online Nutrition &"
            accentWord="Indian Meal Planner"
            description="Search balanced Indian meals across Vegetarian, Non-Vegetarian, Vegan, and Eggetarian preferences. Nutritional values are approximate estimates — consult a qualified nutritionist for personalized medical or dietary plans."
          />

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Food Library */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1">
                  <SearchBar value={foodSearch} onChange={setFoodSearch} placeholder="Search Indian meals (e.g. Poha, Paneer, Dal, Chicken)..." />
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {MEAL_PREFERENCES.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPrefFilter(p)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border cursor-pointer ${
                      prefFilter === p ? 'bg-[#C6FF00] text-[#080808] border-[#C6FF00]' : 'bg-[#151515] text-zinc-300 border-white/10'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[540px] overflow-y-auto pr-1">
                {filteredFoods.map((food) => (
                  <div key={food.id} className="bg-[#161616] border border-white/8 rounded-2xl p-4 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider">
                        <span className="text-[#C6FF00]">{food.slot}</span>
                        <span className="text-zinc-400">{food.pref}</span>
                      </div>
                      <h4 className="font-semibold text-sm text-white mt-1">{food.name}</h4>
                      <p className="text-[11px] text-zinc-400 mt-1">{food.note}</p>
                      <div className="mt-2.5 flex flex-wrap gap-2 text-[10px] text-zinc-300">
                        <span>{food.calories} kcal</span>
                        <span>P: {food.protein}g</span>
                        <span>C: {food.carbs}g</span>
                        <span>F: {food.fat}g</span>
                        <span>Fib: {food.fibre}g</span>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="secondary"
                      icon={Plus}
                      className="mt-3"
                      onClick={() => {
                        addMealToLog(food)
                        showToast(`Added ${food.name} to today's meal log.`, 'success')
                      }}
                    >
                      Add to Log
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            {/* Today's Meal Log + Water + Diet Prefs */}
            <div className="lg:col-span-5 space-y-5">
              <div className="bg-[#161616] border border-white/10 rounded-2xl p-5">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-display text-2xl font-bold uppercase text-white">Daily Meal Log</h3>
                  <span className="text-xs font-bold text-[#C6FF00]">{mealTotals.calories} kcal est.</span>
                </div>
                <div className="grid grid-cols-4 gap-2 text-center mb-4 text-[11px] bg-[#101010] rounded-xl p-3 border border-white/6">
                  <div><div className="font-bold text-white">{mealTotals.protein}g</div><div className="text-zinc-500">Protein</div></div>
                  <div><div className="font-bold text-white">{mealTotals.carbs}g</div><div className="text-zinc-500">Carbs</div></div>
                  <div><div className="font-bold text-white">{mealTotals.fat}g</div><div className="text-zinc-500">Fat</div></div>
                  <div><div className="font-bold text-white">{mealTotals.fibre}g</div><div className="text-zinc-500">Fibre</div></div>
                </div>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {mealLog.map((m) => (
                    <div key={m.id} className="bg-[#101010] border border-white/6 rounded-xl px-3 py-2.5 flex items-center justify-between gap-2 text-xs">
                      <div className="min-w-0">
                        <div className="font-semibold text-white truncate">{m.name}</div>
                        <div className="text-zinc-500">{m.slot} · {m.calories} kcal</div>
                      </div>
                      <button type="button" onClick={() => removeMealFromLog(m.id)} className="text-zinc-500 hover:text-[#F44336] cursor-pointer">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Water Tracker */}
              <div className="bg-[#161616] border border-sky-400/25 rounded-2xl p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-400">
                    <Droplets className="w-4 h-4" /> Water Intake Tracker
                  </span>
                  <span className="text-xs text-zinc-300">{waterGlasses} / 10 glasses (Est. target ~{waterLitres}L)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Button size="sm" variant="secondary" onClick={() => setWaterGlasses(Math.max(0, waterGlasses - 1))}>-1</Button>
                  <div className="flex-1 h-2.5 rounded-full bg-white/10 overflow-hidden">
                    <div className="h-full bg-sky-400 rounded-full transition-all" style={{ width: `${Math.min(100, waterGlasses * 10)}%` }} />
                  </div>
                  <Button size="sm" onClick={() => setWaterGlasses(Math.min(16, waterGlasses + 1))}>+1 Glass</Button>
                </div>
              </div>

              {/* Allergy / Avoidance Notes */}
              <div className="bg-[#161616] border border-white/10 rounded-2xl p-5 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400">Dietary Preferences &amp; Allergies</h4>
                <InputField
                  label="Allergies / Avoided Foods"
                  placeholder="e.g. Peanuts, lactose, shellfish..."
                  value={dietPrefs.allergies}
                  onChange={(e) => setDietPrefs({ ...dietPrefs, allergies: e.target.value })}
                />
                <div className="text-[11px] text-zinc-500 flex items-start gap-2">
                  <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-amber-400" />
                  <span>Sustainable nutrition only — no crash diets or extreme calorie restrictions.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* E & F. Progress Tracker + BMI / Calorie Calculators + Private Photos */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7">
            <ProgressChart
              title="Weight Progress History (kg)"
              subtitle={`Starting: ${startWeight} kg · Current: ${currentWeight} kg · Normal fluctuations are part of every journey`}
              type="line"
              data={weightChartData}
              xKey="date"
              series={[{ key: 'weight', name: 'Weight (kg)', color: '#C6FF00' }]}
              height={280}
            />
          </div>
          <div className="lg:col-span-5 bg-[#151515] border border-white/10 rounded-2xl p-6 space-y-4">
            <h3 className="font-display text-2xl font-bold uppercase text-white">Add Weight Entry</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                if (!weightForm.weight) return
                addWeightEntry({
                  date: new Date().toISOString().split('T')[0],
                  weight: Number(weightForm.weight),
                  waist: weightForm.waist || '—',
                  note: weightForm.note || 'Logged entry',
                })
                setWeightForm({ weight: '', waist: '', note: '' })
                showToast('Weight entry added locally.', 'success')
              }}
              className="space-y-3"
            >
              <div className="grid grid-cols-2 gap-3">
                <InputField label="Weight (kg)" type="number" step="0.1" value={weightForm.weight} onChange={(e) => setWeightForm({ ...weightForm, weight: e.target.value })} />
                <InputField label="Waist (cm, opt.)" type="number" value={weightForm.waist} onChange={(e) => setWeightForm({ ...weightForm, waist: e.target.value })} />
              </div>
              <InputField label="Progress Note" placeholder="Energy, sleep, workout wins..." value={weightForm.note} onChange={(e) => setWeightForm({ ...weightForm, note: e.target.value })} />
              <Button type="submit" fullWidth icon={Plus}>Save Entry</Button>
            </form>
            <div className="max-h-28 overflow-y-auto space-y-1.5 pt-2 border-t border-white/8 text-xs">
              {weightEntries.slice().reverse().map((e) => (
                <div key={e.id} className="flex items-center justify-between text-zinc-300">
                  <span>{formatDate(e.date)} · <strong>{e.weight} kg</strong></span>
                  <button type="button" onClick={() => deleteWeightEntry(e.id)} className="text-zinc-500 hover:text-[#F44336] cursor-pointer">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* BMI & Estimates */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-[#151515] border border-white/10 rounded-2xl p-5">
            <div className="text-xs font-bold uppercase tracking-wider text-zinc-400">BMI Screening Measure</div>
            <div className="font-display text-4xl font-extrabold mt-2" style={{ color: bmi?.color || '#C6FF00' }}>
              {bmi ? bmi.value : '—'}
            </div>
            <div className="text-xs text-zinc-300 mt-1">{bmi?.category || 'Enter height & weight'}</div>
            <p className="text-[11px] text-zinc-500 mt-2">General screening only — not a complete assessment of health or muscle mass.</p>
          </div>
          <div className="bg-[#151515] border border-white/10 rounded-2xl p-5">
            <div className="text-xs font-bold uppercase tracking-wider text-zinc-400">Estimated Daily Intake</div>
            <div className="font-display text-4xl font-extrabold text-[#C6FF00] mt-2">
              {cal ? `${cal.target} kcal` : '—'}
            </div>
            <div className="text-xs text-zinc-300 mt-1">
              {cal ? `P: ${cal.proteinG}g · C: ${cal.carbsG}g · F: ${cal.fatsG}g` : ''}
            </div>
            <p className="text-[11px] text-zinc-500 mt-2">Rough estimate only — not a medical prescription.</p>
          </div>
          <div className="bg-[#151515] border border-white/10 rounded-2xl p-5">
            <div className="text-xs font-bold uppercase tracking-wider text-zinc-400">Est. Daily Water Goal</div>
            <div className="font-display text-4xl font-extrabold text-sky-400 mt-2">~{waterLitres} L</div>
            <div className="text-xs text-zinc-300 mt-1">Adjust higher in warm weather / heavy sweat</div>
            <p className="text-[11px] text-zinc-500 mt-2">Based on 35 ml / kg baseline heuristic.</p>
          </div>
        </div>

        {/* Private Progress Photos (Explicit Consent) */}
        <div className="bg-[#151515] border border-white/10 rounded-3xl p-6 sm:p-8 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-2xl font-bold uppercase text-white inline-flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#C6FF00]" /> Private Progress Photo Vault (Local Demo)
              </h3>
              <p className="text-xs text-zinc-400 mt-1">Stored exclusively in your browser LocalStorage — never shown on public pages.</p>
            </div>
            <label className="inline-flex items-center gap-2 text-xs text-zinc-200 cursor-pointer">
              <input type="checkbox" checked={photoConsent} onChange={(e) => setPhotoConsent(e.target.checked)} className="accent-[#C6FF00] w-4 h-4" />
              I consent to store photos locally
            </label>
          </div>
          {photoConsent ? (
            <PhotoUpload
              variant="dropzone"
              accent="lime"
              label="Upload Private Progress Photo"
              hint="Visible only inside your personal browser session"
              value=""
              onChange={(url) => {
                addProgressPhoto({ url })
                showToast('Private progress photo saved locally.', 'success')
              }}
            />
          ) : (
            <div className="rounded-xl bg-[#101010] border border-white/8 p-4 text-xs text-zinc-400">
              Enable the consent checkbox above to unlock the private upload dropzone.
            </div>
          )}
          {progressPhotos.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {progressPhotos.map((p) => (
                <div key={p.id} className="relative rounded-xl overflow-hidden border border-white/10 aspect-[3/4]">
                  <img src={p.url} alt="Private progress" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => deleteProgressPhoto(p.id)}
                    className="absolute top-2 right-2 p-1.5 rounded-lg bg-black/75 text-[#F44336] cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                  <span className="absolute bottom-2 left-2 text-[10px] bg-black/75 px-2 py-0.5 rounded text-white">
                    {formatDate(p.date)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* G. Online Weight Loss Coaching & Demo Messaging */}
      <section id="coaching" className="py-20 bg-[#0d0d0d] border-t border-white/8 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 space-y-5">
            <SectionHeading eyebrow="Real Human Support" title="Nutrition & Fitness" accentWord="Coaches" />
            <div className="space-y-3">
              {nutritionCoaches.map((c) => (
                <div key={c.id} className="bg-[#161616] border border-white/10 rounded-2xl p-4 flex items-center gap-4">
                  <img src={getMedia(c.imageKey)} alt={c.name} className="w-16 h-16 rounded-xl object-cover object-top" />
                  <div className="flex-1">
                    <div className="font-display text-xl font-bold uppercase text-white">{c.name}</div>
                    <div className="text-xs text-[#C6FF00]">{c.role} · {c.experience} yrs exp</div>
                    <div className="text-[11px] text-zinc-400 mt-0.5">{c.availability}</div>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/online-membership" className="inline-block">
              <Button icon={ArrowRight} iconPosition="right">View Online Plans (From ₹999/mo)</Button>
            </Link>
          </div>

          <div className="lg:col-span-6 bg-[#161616] border border-white/10 rounded-3xl p-6 flex flex-col">
            <div className="flex items-center gap-2 mb-4">
              <MessageSquare className="w-5 h-5 text-[#C6FF00]" />
              <h3 className="font-display text-2xl font-bold uppercase text-white">Coach Messages (Demo)</h3>
            </div>
            <div className="flex-1 space-y-3 max-h-64 overflow-y-auto mb-4 pr-1">
              {coachMessages.map((m) => (
                <div key={m.id} className={`rounded-2xl p-3.5 text-xs ${m.role === 'member' ? 'bg-[#C6FF00]/12 border border-[#C6FF00]/25 ml-8' : 'bg-[#101010] border border-white/8 mr-8'}`}>
                  <div className="font-bold text-white">{m.sender} <span className="text-zinc-500 font-normal">· {m.time}</span></div>
                  <p className="text-zinc-200 mt-1">{m.text}</p>
                </div>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                if (!chatInput.trim()) return
                sendCoachMessage(user?.name || 'Member', 'member', chatInput.trim())
                setChatInput('')
                showToast('Demo message sent locally.', 'info')
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask your coach a question (demo only)..."
                className="flex-1 bg-[#101010] border border-white/12 rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-[#C6FF00]"
              />
              <Button type="submit" icon={Send}>Send</Button>
            </form>
            <p className="text-[11px] text-zinc-500 mt-2">Local demo chat only — real coach messaging requires a backend provider.</p>
          </div>
        </div>
      </section>
    </div>
  )
}
