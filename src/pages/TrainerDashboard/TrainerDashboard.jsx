import { useState } from 'react'
import { Calendar, CheckCircle2, Dumbbell, MessageSquare, Plus, Trash2, Users, Video } from 'lucide-react'
import DashboardLayout from '../../layouts/DashboardLayout'
import StatisticsCard from '../../components/common/StatisticsCard'
import InputField from '../../components/common/InputField'
import Button from '../../components/common/Button'
import { useGymData } from '../../context/GymDataContext'
import { useOnlinePlatform } from '../../context/OnlinePlatformContext'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'

const NAV_ITEMS = [
  { key: 'overview', label: 'Assigned Members', icon: Users },
  { key: 'lessons', label: 'Video Lessons', icon: Video },
  { key: 'live', label: 'Schedule Live Class', icon: Calendar },
  { key: 'feedback', label: 'Progress Feedback', icon: MessageSquare },
]

export default function TrainerDashboard() {
  const { members } = useGymData()
  const {
    lessons,
    addVideoLesson,
    deleteVideoLesson,
    liveClasses,
    addLiveClass,
    deleteLiveClass,
    coachFeedback,
    addCoachFeedback,
  } = useOnlinePlatform()
  const { user } = useAuth()
  const { showToast } = useToast()

  const [tab, setTab] = useState('overview')
  const [lessonForm, setLessonForm] = useState({
    title: '',
    category: 'Punching Techniques',
    level: 'Beginner',
    duration: '15 min',
    summary: '',
    videoUrl: '',
  })
  const [liveForm, setLiveForm] = useState({
    title: '',
    date: '2026-12-28',
    time: '07:00 PM IST',
    duration: '45 min',
    level: 'Beginner',
    capacity: 25,
    status: 'Booking Open',
    category: 'Boxing Fitness',
  })
  const [fbForm, setFbForm] = useState({ member: members[0]?.name || 'Arjun Sharma', note: '' })

  return (
    <DashboardLayout
      items={NAV_ITEMS}
      activeKey={tab}
      onSelect={setTab}
      title="Trainer Dashboard"
      subtitle={`${user?.name || 'Boxing Coach'} · Online Boxing & Conditioning`}
    >
      {tab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatisticsCard label="Assigned Members" value={members.length} subtext="Active demo roster" icon={Users} accent="lime" />
            <StatisticsCard label="Video Lessons" value={lessons.length} subtext="Library items" icon={Video} accent="crimson" />
            <StatisticsCard label="Live Classes" value={liveClasses.length} subtext="Virtual schedule" icon={Calendar} accent="blue" />
            <StatisticsCard label="Feedback Notes" value={coachFeedback.length} subtext="Sent to athletes" icon={MessageSquare} accent="amber" />
          </div>

          <div className="bg-[#161616] border border-white/8 rounded-2xl p-6">
            <h2 className="font-display text-2xl font-bold uppercase text-white mb-4 flex items-center gap-2">
              <Dumbbell className="w-5 h-5 text-[#C6FF00]" /> Assigned Members
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-[11px] uppercase tracking-wider text-zinc-400">
                    <th className="py-3 pr-4">Member</th>
                    <th className="py-3 pr-4">Plan</th>
                    <th className="py-3 pr-4">Level</th>
                    <th className="py-3 pr-4">Status</th>
                    <th className="py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/6">
                  {members.map((m) => (
                    <tr key={m.id}>
                      <td className="py-3 pr-4 font-semibold text-white">{m.name}</td>
                      <td className="py-3 pr-4 text-zinc-300">{m.plan}</td>
                      <td className="py-3 pr-4 text-[#C6FF00]">{m.level}</td>
                      <td className="py-3 pr-4 text-zinc-300">{m.status}</td>
                      <td className="py-3 text-right">
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => {
                            setFbForm((f) => ({ ...f, member: m.name }))
                            setTab('feedback')
                          }}
                        >
                          Add Feedback
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {tab === 'lessons' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-[#161616] border border-white/8 rounded-2xl p-6">
            <h2 className="font-display text-2xl font-bold uppercase text-white mb-4">Add Video Lesson Metadata</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                if (!lessonForm.title.trim()) return
                addVideoLesson({
                  ...lessonForm,
                  coach: user?.name || 'Dante Reyes',
                  imageKey: 'charRafael',
                  drills: ['3 min warm-up', '3 min technical drill', '2 min cool-down'],
                })
                setLessonForm({ title: '', category: 'Punching Techniques', level: 'Beginner', duration: '15 min', summary: '', videoUrl: '' })
                showToast('Video lesson details saved locally.', 'success')
              }}
              className="space-y-3"
            >
              <InputField label="Lesson Title" value={lessonForm.title} onChange={(e) => setLessonForm({ ...lessonForm, title: e.target.value })} required />
              <InputField label="Category" as="select" value={lessonForm.category} onChange={(e) => setLessonForm({ ...lessonForm, category: e.target.value })} options={['Boxing Fundamentals', 'Punching Techniques', 'Footwork', 'Defense', 'Heavy Bag Training', 'Shadowboxing', 'Boxing Fitness', 'Conditioning']} />
              <div className="grid grid-cols-2 gap-3">
                <InputField label="Level" as="select" value={lessonForm.level} onChange={(e) => setLessonForm({ ...lessonForm, level: e.target.value })} options={['Beginner', 'Intermediate', 'Advanced']} />
                <InputField label="Duration" value={lessonForm.duration} onChange={(e) => setLessonForm({ ...lessonForm, duration: e.target.value })} />
              </div>
              <InputField label="Video URL (Optional MP4/HLS)" placeholder="https://..." value={lessonForm.videoUrl} onChange={(e) => setLessonForm({ ...lessonForm, videoUrl: e.target.value })} />
              <InputField label="Summary" as="textarea" value={lessonForm.summary} onChange={(e) => setLessonForm({ ...lessonForm, summary: e.target.value })} />
              <Button type="submit" fullWidth icon={Plus}>Save Lesson</Button>
            </form>
          </div>
          <div className="lg:col-span-7 space-y-3">
            {lessons.map((l) => (
              <div key={l.id} className="bg-[#161616] border border-white/8 rounded-2xl p-4 flex items-center justify-between gap-4">
                <div>
                  <div className="font-semibold text-white">{l.title}</div>
                  <div className="text-xs text-zinc-400">{l.category} · {l.level} · {l.duration}</div>
                </div>
                <button type="button" onClick={() => deleteVideoLesson(l.id)} className="text-zinc-500 hover:text-[#F44336] cursor-pointer">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'live' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-[#161616] border border-white/8 rounded-2xl p-6">
            <h2 className="font-display text-2xl font-bold uppercase text-white mb-4">Schedule Online Class</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                if (!liveForm.title.trim()) return
                addLiveClass({ ...liveForm, coach: user?.name || 'Dante Reyes', capacity: Number(liveForm.capacity) })
                setLiveForm({ ...liveForm, title: '' })
                showToast('Live online class added to schedule (demo).', 'success')
              }}
              className="space-y-3"
            >
              <InputField label="Class Title" value={liveForm.title} onChange={(e) => setLiveForm({ ...liveForm, title: e.target.value })} required />
              <div className="grid grid-cols-2 gap-3">
                <InputField label="Date" type="date" value={liveForm.date} onChange={(e) => setLiveForm({ ...liveForm, date: e.target.value })} />
                <InputField label="Time (IST)" value={liveForm.time} onChange={(e) => setLiveForm({ ...liveForm, time: e.target.value })} />
                <InputField label="Duration" value={liveForm.duration} onChange={(e) => setLiveForm({ ...liveForm, duration: e.target.value })} />
                <InputField label="Capacity" type="number" value={liveForm.capacity} onChange={(e) => setLiveForm({ ...liveForm, capacity: e.target.value })} />
              </div>
              <InputField label="Status" as="select" value={liveForm.status} onChange={(e) => setLiveForm({ ...liveForm, status: e.target.value })} options={['Booking Open', 'Upcoming', 'Live Now']} />
              <Button type="submit" fullWidth icon={Plus}>Add Live Class</Button>
            </form>
          </div>
          <div className="lg:col-span-7 space-y-3">
            {liveClasses.map((c) => (
              <div key={c.id} className="bg-[#161616] border border-white/8 rounded-2xl p-4 flex items-center justify-between gap-4">
                <div>
                  <div className="font-semibold text-white">{c.title}</div>
                  <div className="text-xs text-zinc-400">{c.date} · {c.time} · {c.status} · {c.booked}/{c.capacity} seats</div>
                </div>
                <button type="button" onClick={() => deleteLiveClass(c.id)} className="text-zinc-500 hover:text-[#F44336] cursor-pointer">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'feedback' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-[#161616] border border-white/8 rounded-2xl p-6">
            <h2 className="font-display text-2xl font-bold uppercase text-white mb-4">Record Coaching Feedback</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                if (!fbForm.note.trim()) return
                addCoachFeedback({ member: fbForm.member, author: user?.name || 'Dante Reyes', note: fbForm.note })
                setFbForm({ ...fbForm, note: '' })
                showToast('Feedback posted to member demo dashboard.', 'success')
              }}
              className="space-y-3"
            >
              <InputField label="Select Member" as="select" value={fbForm.member} onChange={(e) => setFbForm({ ...fbForm, member: e.target.value })} options={members.map((m) => m.name)} />
              <InputField label="Feedback Notes" as="textarea" value={fbForm.note} onChange={(e) => setFbForm({ ...fbForm, note: e.target.value })} placeholder="Technique cues, recovery reminder..." />
              <Button type="submit" fullWidth icon={CheckCircle2}>Post Feedback</Button>
            </form>
          </div>
          <div className="lg:col-span-7 space-y-3">
            {coachFeedback.map((fb) => (
              <div key={fb.id} className="bg-[#161616] border border-white/8 rounded-2xl p-4 text-sm">
                <div className="font-bold text-white">{fb.member} <span className="text-xs text-zinc-500 font-normal">· by {fb.author} ({fb.date})</span></div>
                <p className="text-zinc-300 mt-1">{fb.note}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </DashboardLayout>
  )
}
