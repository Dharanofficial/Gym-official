import { useState } from 'react'
import { Apple, CheckCircle2, Droplets, MessageSquare, Users } from 'lucide-react'
import DashboardLayout from '../../layouts/DashboardLayout'
import StatisticsCard from '../../components/common/StatisticsCard'
import InputField from '../../components/common/InputField'
import Button from '../../components/common/Button'
import { INDIAN_FOOD_LIBRARY } from '../../data/weightLoss'
import { useGymData } from '../../context/GymDataContext'
import { useOnlinePlatform } from '../../context/OnlinePlatformContext'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'

const NAV_ITEMS = [
  { key: 'overview', label: 'Assigned Members', icon: Users },
  { key: 'meals', label: 'Meal Plan Builder', icon: Apple },
  { key: 'feedback', label: 'Consultation Notes', icon: MessageSquare },
]

export default function CoachDashboard() {
  const { members } = useGymData()
  const { dietPrefs, setDietPrefs, mealLog, addMealToLog, waterGlasses, coachFeedback, addCoachFeedback } = useOnlinePlatform()
  const { user } = useAuth()
  const { showToast } = useToast()

  const [tab, setTab] = useState('overview')
  const [noteForm, setNoteForm] = useState({ member: members[0]?.name || 'Arjun Sharma', note: '' })

  return (
    <DashboardLayout
      items={NAV_ITEMS}
      activeKey={tab}
      onSelect={setTab}
      title="Nutrition Coach Hub"
      subtitle={`${user?.name || 'Sofia Mendez'} · Sustainable Indian Nutrition Coaching`}
    >
      {tab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatisticsCard label="Active Clients" value={members.length} subtext="Demo member roster" icon={Users} accent="lime" />
            <StatisticsCard label="Diet Preference" value={dietPrefs.preference} subtext="Active sample client" icon={Apple} accent="lime" />
            <StatisticsCard label="Hydration Logged" value={`${waterGlasses} / 10`} subtext="Glasses today" icon={Droplets} accent="blue" />
            <StatisticsCard label="Meals Logged" value={mealLog.length} subtext="Current day log" icon={CheckCircle2} accent="amber" />
          </div>

          <div className="bg-[#161616] border border-white/8 rounded-2xl p-6 space-y-4">
            <h2 className="font-display text-2xl font-bold uppercase text-white">Client Dietary Profile (Demo)</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputField label="Preference" as="select" value={dietPrefs.preference} onChange={(e) => setDietPrefs({ ...dietPrefs, preference: e.target.value })} options={['Vegetarian', 'Non-Vegetarian', 'Vegan', 'Eggetarian']} />
              <InputField label="Allergies / Avoided Foods" value={dietPrefs.allergies} onChange={(e) => setDietPrefs({ ...dietPrefs, allergies: e.target.value })} />
              <InputField className="sm:col-span-2" label="Nutrition Guidance Note" as="textarea" value={dietPrefs.nutritionNote} onChange={(e) => setDietPrefs({ ...dietPrefs, nutritionNote: e.target.value })} />
            </div>
            <Button onClick={() => showToast('Dietary preferences updated locally.', 'success')}>Save Guidance</Button>
          </div>
        </div>
      )}

      {tab === 'meals' && (
        <div className="space-y-4">
          <div className="text-xs text-zinc-400">
            Click any balanced Indian meal below to assign it directly to the member&rsquo;s daily demo meal log.
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {INDIAN_FOOD_LIBRARY.map((food) => (
              <div key={food.id} className="bg-[#161616] border border-white/8 rounded-2xl p-4 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between text-[10px] font-bold uppercase text-[#C6FF00]">
                    <span>{food.slot}</span>
                    <span className="text-zinc-400">{food.pref}</span>
                  </div>
                  <div className="font-semibold text-sm text-white mt-1">{food.name}</div>
                  <div className="text-[11px] text-zinc-400 mt-1">
                    {food.calories} kcal · P {food.protein}g · C {food.carbs}g · F {food.fat}g · Fibre {food.fibre}g
                  </div>
                </div>
                <Button
                  size="sm"
                  variant="secondary"
                  className="mt-3"
                  onClick={() => {
                    addMealToLog(food)
                    showToast(`Assigned ${food.name} to member log.`, 'success')
                  }}
                >
                  Assign to Plan
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'feedback' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-[#161616] border border-white/8 rounded-2xl p-6">
            <h2 className="font-display text-2xl font-bold uppercase text-white mb-4">Record Nutrition Feedback</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                if (!noteForm.note.trim()) return
                addCoachFeedback({ member: noteForm.member, author: user?.name || 'Sofia Mendez', note: noteForm.note })
                setNoteForm({ ...noteForm, note: '' })
                showToast('Nutrition feedback saved locally.', 'success')
              }}
              className="space-y-3"
            >
              <InputField label="Member" as="select" value={noteForm.member} onChange={(e) => setNoteForm({ ...noteForm, member: e.target.value })} options={members.map((m) => m.name)} />
              <InputField label="Consultation Note" as="textarea" value={noteForm.note} onChange={(e) => setNoteForm({ ...noteForm, note: e.target.value })} placeholder="Protein timing, hydration, sustainable swaps..." />
              <Button type="submit" fullWidth icon={CheckCircle2}>Save Consultation Note</Button>
            </form>
          </div>
          <div className="lg:col-span-7 space-y-3">
            {coachFeedback.map((fb) => (
              <div key={fb.id} className="bg-[#161616] border border-white/8 rounded-2xl p-4 text-sm">
                <div className="font-bold text-white">{fb.member} <span className="text-xs text-zinc-500 font-normal">· {fb.author} ({fb.date})</span></div>
                <p className="text-zinc-300 mt-1">{fb.note}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </DashboardLayout>
  )
}
