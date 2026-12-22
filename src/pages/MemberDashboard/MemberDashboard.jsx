import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Activity,
  Calculator,
  Calendar,
  CreditCard,
  Dumbbell,
  Flame,
  LayoutDashboard,
  Plus,
  Swords,
  Target,
  Trash2,
  TrendingUp,
  Trophy,
  User,
} from 'lucide-react'
import DashboardLayout from '../../layouts/DashboardLayout'
import StatisticsCard from '../../components/common/StatisticsCard'
import ProgressChart from '../../components/common/ProgressChart'
import { getMedia } from '../../data/media'
import Button from '../../components/common/Button'
import InputField from '../../components/common/InputField'
import Modal from '../../components/common/Modal'
import PhotoUpload from '../../components/forms/PhotoUpload'
import { useAuth } from '../../context/AuthContext'
import { useGymData } from '../../context/GymDataContext'
import { useToast } from '../../context/ToastContext'
import { MEMBER_PROGRESS_DATA } from '../../data/adminData'
import { TRAINING_LEVELS } from '../../data/programs'
import { calculateBMI, calculateCalories, formatCurrency, formatDate } from '../../utils/helpers'

const NAV_ITEMS = [
  { key: 'overview', label: 'Overview', icon: LayoutDashboard },
  { key: 'progress', label: 'Fitness Progress', icon: TrendingUp },
  { key: 'workouts', label: 'Workout Planner', icon: Dumbbell },
  { key: 'boxing', label: 'Boxing Tracker', icon: Swords },
  { key: 'tools', label: 'BMI & Calories', icon: Calculator },
  { key: 'membership', label: 'Membership', icon: CreditCard },
  { key: 'profile', label: 'Profile Settings', icon: User },
]

export default function MemberDashboard({ initialTab = 'overview' }) {
  const { user, updateProfile } = useAuth()
  const {
    bookings,
    cancelBooking,
    workoutLogs,
    workoutLogsCrud,
    boxingProgress,
    updateBoxingSkill,
    goals,
    goalsCrud,
    plans,
    recordDemoPayment,
  } = useGymData()
  const { showToast } = useToast()
  const navigate = useNavigate()

  const [tab, setTab] = useState(initialTab)

  useEffect(() => {
    setTab(initialTab)
  }, [initialTab])

  // Workout log form
  const [logForm, setLogForm] = useState({ exercise: '', sets: 4, reps: 8, weight: '', notes: '' })
  // Goal form
  const [goalForm, setGoalForm] = useState({ title: '', target: 'Q2 2027', progress: 25 })
  // BMI & Calorie tool state
  const [bmiInput, setBmiInput] = useState({ weightKg: user?.weightKg || 84, heightCm: user?.heightCm || 183 })
  const [calInput, setCalInput] = useState({
    weightKg: user?.weightKg || 84,
    heightCm: user?.heightCm || 183,
    age: 28,
    gender: 'male',
    activityFactor: '1.55',
    goal: 'cut',
  })
  // Profile edit
  const [profileForm, setProfileForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    goal: user?.goal || '',
    trainingLevel: user?.trainingLevel || 'Intermediate',
    heightCm: user?.heightCm || 183,
    weightKg: user?.weightKg || 84,
  })
  // Renewal modal
  const [renewPlan, setRenewPlan] = useState(null)

  const memberBookings = useMemo(
    () => bookings.filter((b) => b.member === user?.name || b.member === 'Guest Member'),
    [bookings, user]
  )

  const bmiResult = calculateBMI(bmiInput.weightKg, bmiInput.heightCm)
  const calResult = calculateCalories(calInput)
  const activeLevelObj = TRAINING_LEVELS.find((l) => l.name === user?.trainingLevel) || TRAINING_LEVELS[1]

  const handleAddLog = (e) => {
    e.preventDefault()
    if (!logForm.exercise.trim()) return
    workoutLogsCrud.add({
      ...logForm,
      date: new Date().toISOString().split('T')[0],
    })
    setLogForm({ exercise: '', sets: 4, reps: 8, weight: '', notes: '' })
    showToast('Workout session logged locally.', 'success', 'Logged')
  }

  const handleAddGoal = (e) => {
    e.preventDefault()
    if (!goalForm.title.trim()) return
    goalsCrud.add({ ...goalForm, progress: Number(goalForm.progress) })
    setGoalForm({ title: '', target: 'Q2 2027', progress: 25 })
    showToast('New fitness goal added.', 'success', 'Goal Saved')
  }

  const handleSaveProfile = (e) => {
    e.preventDefault()
    updateProfile({
      ...profileForm,
      heightCm: Number(profileForm.heightCm),
      weightKg: Number(profileForm.weightKg),
    })
    showToast('Member profile updated in LocalStorage.', 'success', 'Profile Saved')
  }

  const handleRenewConfirm = () => {
    if (!renewPlan) return
    const expiry = new Date()
    expiry.setMonth(expiry.getMonth() + 1)
    updateProfile({
      membershipPlan: renewPlan.name,
      membershipStatus: 'Active',
      membershipExpiry: expiry.toISOString().split('T')[0],
    })
    recordDemoPayment({
      member: user.name,
      plan: `${renewPlan.name} (Renewal Demo)`,
      amount: renewPlan.monthlyPrice,
      method: 'Simulated Demo UPI',
    })
    showToast(`${renewPlan.displayName} renewed locally (no real payment).`, 'success', 'Membership Updated')
    setRenewPlan(null)
  }

  return (
    <DashboardLayout
      items={NAV_ITEMS}
      activeKey={tab}
      onSelect={setTab}
      title={`Welcome, ${user?.name?.split(' ')[0] || 'Athlete'}`}
      subtitle={`${user?.membershipPlan || 'BASIC'} Membership · ${user?.trainingLevel || 'Intermediate'} Track`}
      actionLabel="Book a Class"
      onActionClick={() => navigate('/schedule')}
    >
      {/* OVERVIEW */}
      {tab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <StatisticsCard
              label="Membership Status"
              value={user?.membershipStatus || 'Active'}
              subtext={`Expires ${formatDate(user?.membershipExpiry)}`}
              icon={CreditCard}
              accent="lime"
            />
            <StatisticsCard
              label="Weekly Attendance"
              value="5 / 6"
              subtext="Sessions completed"
              trend="+18%"
              icon={Activity}
              accent="lime"
            />
            <StatisticsCard
              label="Calories Burned (Wk)"
              value="3,670"
              subtext="Estimated active output"
              trend="+12%"
              icon={Flame}
              accent="crimson"
            />
            <StatisticsCard
              label="Upcoming Bookings"
              value={memberBookings.length}
              subtext="Reserved demo classes"
              icon={Calendar}
              accent="blue"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8">
              <ProgressChart
                title="Weekly Workout Duration"
                subtitle="Minutes trained per day across the current week (sample data)"
                type="bar"
                data={MEMBER_PROGRESS_DATA.workoutFrequency}
                xKey="day"
                series={[{ key: 'minutes', name: 'Minutes', color: '#C6FF00' }]}
                height={270}
              />
            </div>

            <div className="lg:col-span-4 bg-[#181818] border border-white/8 rounded-2xl overflow-hidden flex flex-col">
              <div className="relative h-56 overflow-hidden">
                <img
                  src={getMedia(
                    user?.trainingLevel === 'Advanced'
                      ? 'charKairo'
                      : user?.trainingLevel === 'Beginner'
                        ? 'charNadia'
                        : 'charRafael'
                  )}
                  alt="MR.GYM Athlete"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4">
                  <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C6FF00]">
                    {user?.trainingLevel || 'Intermediate'} Track
                  </div>
                  <div className="font-display text-2xl font-extrabold uppercase text-white leading-none">
                    {user?.membershipPlan || 'ULTIMATE'} Athlete
                  </div>
                </div>
              </div>
              <div className="p-4 flex-1 flex flex-col justify-end">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-zinc-400">Primary Milestone</span>
                  <span className="font-bold text-[#C6FF00]">{goals[0]?.progress ?? 84}%</span>
                </div>
                <div className="h-2 rounded-full bg-white/8 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#C6FF00]"
                    style={{ width: `${goals[0]?.progress ?? 84}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4 bg-[#181818] border border-white/8 rounded-2xl p-5 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-xl font-bold uppercase text-white mb-3">
                  Active Plan Summary
                </h3>
                <div className="bg-[#121212] border border-[#C6FF00]/30 rounded-xl p-4 space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-400">Tier</span>
                    <span className="font-bold text-[#C6FF00]">{user?.membershipPlan}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-400">Training Level</span>
                    <span className="font-semibold text-white">{user?.trainingLevel}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-400">Joined</span>
                    <span className="text-zinc-200">{formatDate(user?.joinDate)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-400">Renewal Date</span>
                    <span className="text-zinc-200">{formatDate(user?.membershipExpiry)}</span>
                  </div>
                </div>
                <p className="text-xs text-zinc-400 mt-4">
                  <strong className="text-white">Primary Goal:</strong> {user?.goal}
                </p>
              </div>
              <Button className="mt-5" fullWidth size="sm" onClick={() => setTab('membership')}>
                Manage / Renew Plan
              </Button>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#181818] border border-white/8 rounded-2xl p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display text-xl font-bold uppercase text-white">Upcoming &amp; Recent Bookings</h3>
                <Button size="sm" variant="ghost" onClick={() => navigate('/schedule')}>
                  + Book More
                </Button>
              </div>
              <div className="space-y-2.5">
                {memberBookings.map((bk) => (
                  <div key={bk.id} className="bg-[#121212] border border-white/6 rounded-xl p-3.5 flex items-center justify-between gap-3">
                    <div>
                      <div className="text-sm font-bold text-white">{bk.className}</div>
                      <div className="text-xs text-zinc-400 mt-0.5">
                        {bk.day} · {bk.time} · Coach {bk.trainer}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        cancelBooking(bk.id)
                        showToast(`Cancelled booking for ${bk.className}.`, 'info', 'Booking Cancelled')
                      }}
                      className="text-xs text-[#F44336] hover:underline font-semibold cursor-pointer shrink-0"
                    >
                      Cancel
                    </button>
                  </div>
                ))}
                {!memberBookings.length && (
                  <p className="text-sm text-zinc-500 py-6 text-center">No bookings yet. Reserve a class from the Schedule!</p>
                )}
              </div>
            </div>

            <div className="bg-[#181818] border border-white/8 rounded-2xl p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display text-xl font-bold uppercase text-white">Recent Training Logs</h3>
                <Button size="sm" variant="ghost" onClick={() => setTab('workouts')}>
                  View All
                </Button>
              </div>
              <div className="space-y-2.5">
                {workoutLogs.slice(0, 4).map((wl) => (
                  <div key={wl.id} className="bg-[#121212] border border-white/6 rounded-xl p-3.5 flex items-center justify-between gap-3">
                    <div>
                      <div className="text-sm font-bold text-white">{wl.exercise}</div>
                      <div className="text-xs text-zinc-400 mt-0.5">
                        {wl.sets} × {wl.reps} @ {wl.weight} · {wl.date}
                      </div>
                    </div>
                    <span className="text-[10px] font-bold uppercase px-2 py-1 rounded-md bg-[#C6FF00]/12 text-[#C6FF00]">
                      Logged
                    </span>
                  </div>
                ))}
              </div>
            </div>
            </div>
          </div>
        </div>
      )}

      {/* FITNESS PROGRESS */}
      {tab === 'progress' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ProgressChart
              title="Body Weight Progress (kg)"
              subtitle="6-week trend vs target weight (sample data)"
              type="area"
              data={MEMBER_PROGRESS_DATA.weightHistory}
              xKey="week"
              series={[
                { key: 'weight', name: 'Actual (kg)', color: '#C6FF00' },
                { key: 'target', name: 'Target (kg)', color: '#F44336' },
              ]}
            />
            <ProgressChart
              title="Strength Progression (kg)"
              subtitle="Estimated 1RM across Squat, Bench & Deadlift"
              type="line"
              data={MEMBER_PROGRESS_DATA.strengthHistory}
              xKey="month"
              series={[
                { key: 'deadlift', name: 'Deadlift', color: '#F44336' },
                { key: 'squat', name: 'Squat', color: '#C6FF00' },
                { key: 'bench', name: 'Bench', color: '#38BDF8' },
              ]}
            />
          </div>

          <div className="bg-[#181818] border border-white/8 rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <Target className="w-5 h-5 text-[#C6FF00]" />
              <h3 className="font-display text-2xl font-bold uppercase text-white">Personal Fitness Goals</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              {goals.map((g) => (
                <div key={g.id} className="bg-[#121212] border border-white/8 rounded-xl p-4 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-semibold text-sm text-white">{g.title}</h4>
                      <button
                        type="button"
                        onClick={() => goalsCrud.remove(g.id)}
                        aria-label="Delete goal"
                        className="text-zinc-500 hover:text-[#F44336] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-[11px] text-zinc-500 mt-1">Target: {g.target}</p>
                  </div>
                  <div className="mt-4">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-zinc-400">Progress</span>
                      <span className="font-bold text-[#C6FF00]">{g.progress}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={g.progress}
                      onChange={(e) => goalsCrud.update(g.id, { progress: Number(e.target.value) })}
                      className="w-full accent-[#C6FF00] cursor-pointer"
                    />
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={handleAddGoal} className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-4 border-t border-white/8 items-end">
              <div className="sm:col-span-6">
                <InputField
                  label="Add New Goal"
                  placeholder="e.g. Run 5K under 22 minutes"
                  value={goalForm.title}
                  onChange={(e) => setGoalForm({ ...goalForm, title: e.target.value })}
                />
              </div>
              <div className="sm:col-span-3">
                <InputField
                  label="Target Timeline"
                  value={goalForm.target}
                  onChange={(e) => setGoalForm({ ...goalForm, target: e.target.value })}
                />
              </div>
              <div className="sm:col-span-3">
                <Button type="submit" fullWidth icon={Plus}>
                  Save Goal
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* WORKOUT PLANNER & TRACKER */}
      {tab === 'workouts' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 bg-[#181818] border border-white/8 rounded-2xl p-6">
              <h3 className="font-display text-2xl font-bold uppercase text-white mb-4">Log Workout / Exercise</h3>
              <form onSubmit={handleAddLog} className="space-y-3.5">
                <InputField
                  label="Exercise / Session"
                  placeholder="Barbell Bench Press"
                  required
                  value={logForm.exercise}
                  onChange={(e) => setLogForm({ ...logForm, exercise: e.target.value })}
                />
                <div className="grid grid-cols-3 gap-3">
                  <InputField
                    label="Sets"
                    type="number"
                    value={logForm.sets}
                    onChange={(e) => setLogForm({ ...logForm, sets: e.target.value })}
                  />
                  <InputField
                    label="Reps / Time"
                    value={logForm.reps}
                    onChange={(e) => setLogForm({ ...logForm, reps: e.target.value })}
                  />
                  <InputField
                    label="Load / Gear"
                    placeholder="85 kg"
                    value={logForm.weight}
                    onChange={(e) => setLogForm({ ...logForm, weight: e.target.value })}
                  />
                </div>
                <InputField
                  label="Session Notes"
                  placeholder="Form cues, tempo, RPE..."
                  value={logForm.notes}
                  onChange={(e) => setLogForm({ ...logForm, notes: e.target.value })}
                />
                <Button type="submit" fullWidth icon={Plus}>
                  Add to Training History
                </Button>
              </form>
            </div>

            <div className="lg:col-span-7 bg-[#181818] border border-white/8 rounded-2xl p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <div>
                  <h3 className="font-display text-2xl font-bold uppercase text-white">Your Weekly Split</h3>
                  <p className="text-xs text-zinc-400">Training-level selector adjusts your schedule</p>
                </div>
                <select
                  value={user?.trainingLevel || 'Intermediate'}
                  onChange={(e) => {
                    updateProfile({ trainingLevel: e.target.value })
                    showToast(`Switched workout split to ${e.target.value}.`, 'success', 'Level Updated')
                  }}
                  className="bg-[#121212] border border-white/15 rounded-xl px-3 py-2 text-xs font-bold uppercase text-[#C6FF00]"
                >
                  {TRAINING_LEVELS.map((l) => (
                    <option key={l.id} value={l.name}>
                      {l.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeLevelObj.weeklySchedule.map((item) => (
                  <div key={item.day} className="bg-[#121212] border border-white/8 rounded-xl p-3.5">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-[#C6FF00]">{item.day}</div>
                    <div className="text-sm text-white mt-1">{item.focus}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-[#181818] border border-white/8 rounded-2xl p-6">
            <h3 className="font-display text-2xl font-bold uppercase text-white mb-4">Training History</h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-[11px] uppercase tracking-wider text-zinc-400">
                    <th className="py-3 pr-4">Date</th>
                    <th className="py-3 pr-4">Exercise</th>
                    <th className="py-3 pr-4">Sets × Reps</th>
                    <th className="py-3 pr-4">Weight</th>
                    <th className="py-3 pr-4">Notes</th>
                    <th className="py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/6">
                  {workoutLogs.map((wl) => (
                    <tr key={wl.id}>
                      <td className="py-3 pr-4 text-zinc-400">{wl.date}</td>
                      <td className="py-3 pr-4 font-semibold text-white">{wl.exercise}</td>
                      <td className="py-3 pr-4 text-zinc-300">{wl.sets} × {wl.reps}</td>
                      <td className="py-3 pr-4 text-[#C6FF00] font-semibold">{wl.weight}</td>
                      <td className="py-3 pr-4 text-zinc-400">{wl.notes || '—'}</td>
                      <td className="py-3 text-right">
                        <button
                          type="button"
                          onClick={() => workoutLogsCrud.remove(wl.id)}
                          className="text-zinc-500 hover:text-[#F44336] cursor-pointer"
                          aria-label="Delete workout log"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* BOXING TRACKER */}
      {tab === 'boxing' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 bg-[#181818] border border-[#F44336]/30 rounded-2xl p-6">
            <h3 className="font-display text-2xl font-bold uppercase text-white mb-1 flex items-center gap-2">
              <Swords className="w-5 h-5 text-[#F44336]" /> Boxing Skill Assessment
            </h3>
            <p className="text-xs text-zinc-400 mb-6">Update your self/coach demo ratings — saved locally.</p>
            <div className="space-y-4">
              {boxingProgress.map((item) => (
                <div key={item.id}>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-semibold text-white">{item.skill}</span>
                    <span className="font-bold text-[#F44336]">{item.score} / 100</span>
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

          <div className="lg:col-span-6">
            <ProgressChart
              title="Boxing Scorecard"
              subtitle="Live visual breakdown of your current boxing pillar scores"
              type="bar"
              data={boxingProgress}
              xKey="skill"
              series={[{ key: 'score', name: 'Score', color: '#F44336' }]}
              height={310}
            />
          </div>
        </div>
      )}

      {/* BMI & CALORIE CALCULATORS */}
      {tab === 'tools' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-[#181818] border border-white/8 rounded-2xl p-6 space-y-5">
            <div>
              <h3 className="font-display text-2xl font-bold uppercase text-white">BMI Calculator</h3>
              <p className="text-xs text-zinc-400">Informational estimate only — muscle mass can elevate BMI.</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <InputField
                label="Weight (kg)"
                type="number"
                value={bmiInput.weightKg}
                onChange={(e) => setBmiInput({ ...bmiInput, weightKg: e.target.value })}
              />
              <InputField
                label="Height (cm)"
                type="number"
                value={bmiInput.heightCm}
                onChange={(e) => setBmiInput({ ...bmiInput, heightCm: e.target.value })}
              />
            </div>
            {bmiResult && (
              <div className="bg-[#121212] border border-white/10 rounded-2xl p-6 text-center">
                <div className="text-xs uppercase tracking-widest text-zinc-400">Estimated BMI</div>
                <div className="font-display text-6xl font-extrabold mt-1" style={{ color: bmiResult.color }}>
                  {bmiResult.value}
                </div>
                <div className="text-sm font-semibold text-white mt-1">{bmiResult.category}</div>
              </div>
            )}
          </div>

          <div className="bg-[#181818] border border-white/8 rounded-2xl p-6 space-y-5">
            <div>
              <h3 className="font-display text-2xl font-bold uppercase text-white">Calorie &amp; Macro Calculator</h3>
              <p className="text-xs text-zinc-400">Estimated daily intake using Mifflin-St Jeor equation.</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <InputField
                label="Weight (kg)"
                type="number"
                value={calInput.weightKg}
                onChange={(e) => setCalInput({ ...calInput, weightKg: e.target.value })}
              />
              <InputField
                label="Height (cm)"
                type="number"
                value={calInput.heightCm}
                onChange={(e) => setCalInput({ ...calInput, heightCm: e.target.value })}
              />
              <InputField
                label="Age"
                type="number"
                value={calInput.age}
                onChange={(e) => setCalInput({ ...calInput, age: e.target.value })}
              />
              <InputField
                label="Gender"
                as="select"
                value={calInput.gender}
                onChange={(e) => setCalInput({ ...calInput, gender: e.target.value })}
                options={[
                  { value: 'male', label: 'Male' },
                  { value: 'female', label: 'Female' },
                ]}
              />
              <InputField
                label="Activity"
                as="select"
                value={calInput.activityFactor}
                onChange={(e) => setCalInput({ ...calInput, activityFactor: e.target.value })}
                options={[
                  { value: '1.375', label: 'Light (1–3x/wk)' },
                  { value: '1.55', label: 'Moderate (3–5x/wk)' },
                  { value: '1.725', label: 'High (6x/wk)' },
                ]}
              />
              <InputField
                label="Goal"
                as="select"
                value={calInput.goal}
                onChange={(e) => setCalInput({ ...calInput, goal: e.target.value })}
                options={[
                  { value: 'cut', label: 'Fat Loss (-450)' },
                  { value: 'maintain', label: 'Maintain' },
                  { value: 'bulk', label: 'Lean Gain (+350)' },
                ]}
              />
            </div>
            {calResult && (
              <div className="bg-[#121212] border border-white/10 rounded-2xl p-5 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                <div>
                  <div className="text-[10px] uppercase text-zinc-500">Target / day</div>
                  <div className="font-display text-2xl font-extrabold text-[#C6FF00]">{calResult.target}</div>
                  <div className="text-[10px] text-zinc-400">kcal</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase text-zinc-500">Protein</div>
                  <div className="font-display text-2xl font-extrabold text-white">{calResult.proteinG}g</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase text-zinc-500">Carbs</div>
                  <div className="font-display text-2xl font-extrabold text-white">{calResult.carbsG}g</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase text-zinc-500">Fats</div>
                  <div className="font-display text-2xl font-extrabold text-white">{calResult.fatsG}g</div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* MEMBERSHIP RENEWAL */}
      {tab === 'membership' && (
        <div className="space-y-6">
          <div className="bg-[#181818] border border-[#C6FF00]/30 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#C6FF00]">Current Membership</span>
              <h3 className="font-display text-3xl font-extrabold uppercase text-white mt-0.5">
                {user?.membershipPlan} MEMBERSHIP
              </h3>
              <p className="text-xs text-zinc-400 mt-1">
                Status: <strong className="text-white">{user?.membershipStatus}</strong> · Valid through{' '}
                <strong className="text-white">{formatDate(user?.membershipExpiry)}</strong>
              </p>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/12 text-amber-300 text-xs font-semibold">
              <Trophy className="w-4 h-4" /> Sample Renewal Interface (No Real Payments)
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((p) => {
              const isCurrent = user?.membershipPlan === p.name
              return (
                <div
                  key={p.id}
                  className={`rounded-2xl p-6 border flex flex-col justify-between ${
                    isCurrent ? 'bg-[#19200e] border-[#C6FF00]' : 'bg-[#181818] border-white/10'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <h4 className="font-display text-2xl font-bold uppercase text-white">{p.name}</h4>
                      {isCurrent && (
                        <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-[#C6FF00] text-[#080808]">
                          Active
                        </span>
                      )}
                    </div>
                    <div className="font-display text-4xl font-extrabold text-white mt-3">
                      {formatCurrency(p.monthlyPrice)}
                      <span className="text-sm font-sans text-zinc-400"> / mo</span>
                    </div>
                    <p className="text-xs text-zinc-400 mt-2">{p.tagline}</p>
                  </div>
                  <Button
                    className="mt-6"
                    variant={isCurrent ? 'secondary' : 'primary'}
                    fullWidth
                    onClick={() => setRenewPlan(p)}
                  >
                    {isCurrent ? 'Renew This Plan (Demo)' : `Switch to ${p.name}`}
                  </Button>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* PROFILE */}
      {tab === 'profile' && (
        <div className="max-w-2xl bg-[#181818] border border-white/8 rounded-2xl p-6 space-y-5">
          <h3 className="font-display text-2xl font-bold uppercase text-white">Member Profile Settings</h3>
          <PhotoUpload
            variant="avatar"
            accent="lime"
            label="Profile Avatar Photo"
            hint="Drag & drop a portrait or click the neon ring to upload (JPG, PNG, WEBP · max 5 MB)"
            value={user?.avatar || ''}
            defaultValue={getMedia('trainerMarcus')}
            onChange={(dataUrl) => {
              updateProfile({ avatar: dataUrl })
              showToast('Profile photo updated & saved locally.', 'success', 'Avatar Updated')
            }}
          />
          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputField
                label="Full Name"
                value={profileForm.name}
                onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
              />
              <InputField
                label="Phone"
                value={profileForm.phone}
                onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
              />
              <InputField
                label="Height (cm)"
                type="number"
                value={profileForm.heightCm}
                onChange={(e) => setProfileForm({ ...profileForm, heightCm: e.target.value })}
              />
              <InputField
                label="Weight (kg)"
                type="number"
                value={profileForm.weightKg}
                onChange={(e) => setProfileForm({ ...profileForm, weightKg: e.target.value })}
              />
            </div>
            <InputField
              label="Training Level"
              as="select"
              value={profileForm.trainingLevel}
              onChange={(e) => setProfileForm({ ...profileForm, trainingLevel: e.target.value })}
              options={['Beginner', 'Intermediate', 'Advanced']}
            />
            <InputField
              label="Primary Fitness Goal"
              value={profileForm.goal}
              onChange={(e) => setProfileForm({ ...profileForm, goal: e.target.value })}
            />
            <Button type="submit" size="md">
              Save Profile Changes
            </Button>
          </form>
        </div>
      )}

      <Modal
        isOpen={Boolean(renewPlan)}
        onClose={() => setRenewPlan(null)}
        title={`Confirm ${renewPlan?.displayName || ''}`}
        subtitle="Simulated Demo Transaction · No Real Billing"
        footer={
          <>
            <Button variant="secondary" onClick={() => setRenewPlan(null)}>
              Cancel
            </Button>
            <Button onClick={handleRenewConfirm}>Confirm Demo Renewal</Button>
          </>
        }
      >
        <p className="text-sm text-zinc-300">
          This extends your local demo membership by 1 month and adds a sample record to the payment ledger. No real card is charged.
        </p>
      </Modal>
    </DashboardLayout>
  )
}
