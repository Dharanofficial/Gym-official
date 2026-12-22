import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Bell,
  Bookmark,
  CheckCircle2,
  Clock,
  Play,
  ShieldAlert,
  Swords,
  Video,
} from 'lucide-react'
import HeroSection from '../../components/common/HeroSection'
import SectionHeading from '../../components/common/SectionHeading'
import SearchBar from '../../components/common/SearchBar'
import FilterDropdown from '../../components/common/FilterDropdown'
import Button from '../../components/common/Button'
import Modal from '../../components/common/Modal'
import {
  BOXING_SAFETY_CHECKLIST,
  ONLINE_BOXING_LEVELS,
  VIDEO_CATEGORIES,
} from '../../data/onlineBoxing'
import { getMedia } from '../../data/media'
import { useOnlinePlatform } from '../../context/OnlinePlatformContext'
import { useGymData } from '../../context/GymDataContext'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { formatDate } from '../../utils/helpers'

const STATUS_STYLES = {
  'Live Now': 'bg-[#F44336] text-white animate-pulse',
  'Booking Open': 'bg-[#C6FF00]/15 text-[#C6FF00] border border-[#C6FF00]/35',
  Upcoming: 'bg-sky-500/15 text-sky-300 border border-sky-500/35',
  Full: 'bg-zinc-700/60 text-zinc-300',
  Completed: 'bg-white/8 text-zinc-400',
}

export default function OnlineBoxingPage({ initialSection = '' }) {
  const {
    lessons,
    liveClasses,
    completedLessons,
    toggleLessonComplete,
    bookmarkedLessons,
    toggleLessonBookmark,
    lastWatchedId,
    setLastWatchedId,
    liveBookings,
    bookLiveClass,
    cancelLiveClass,
    coachFeedback,
  } = useOnlinePlatform()
  const { trainers, bookQuickBoxingOrConsultation } = useGymData()
  const { user } = useAuth()
  const { showToast } = useToast()

  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [level, setLevel] = useState('All')
  const [activeLesson, setActiveLesson] = useState(null)
  const [joinClassModal, setJoinClassModal] = useState(null)

  useEffect(() => {
    if (!initialSection) return
    const el = document.getElementById(initialSection)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [initialSection])

  const filteredLessons = useMemo(() => {
    return lessons.filter((l) => {
      const mSearch =
        !search.trim() ||
        l.title.toLowerCase().includes(search.toLowerCase()) ||
        l.summary.toLowerCase().includes(search.toLowerCase()) ||
        l.coach.toLowerCase().includes(search.toLowerCase())
      const mCat = category === 'All' || l.category === category
      const mLvl = level === 'All' || l.level === level
      return mSearch && mCat && mLvl
    })
  }, [lessons, search, category, level])

  const lastWatched = lessons.find((l) => l.id === lastWatchedId) || lessons[0]
  const boxingCoaches = trainers.filter((t) => t.category === 'Boxing Coaches')

  const openLesson = (lesson) => {
    setActiveLesson(lesson)
    setLastWatchedId(lesson.id)
  }

  const nextLesson = activeLesson
    ? lessons[(lessons.findIndex((l) => l.id === activeLesson.id) + 1) % lessons.length]
    : null

  return (
    <div className="bg-[#080808] text-white">
      {/* Hero */}
      <HeroSection
        image={getMedia('boxing')}
        eyebrow="MR.GYM Online Boxing Academy"
        title="TRAIN LIKE A CHAMPION."
        accentText="FIGHT WITH CONFIDENCE."
        description="Learn boxing from anywhere with structured training programs, professional coach guidance, step-by-step video lessons, and personal progress tracking."
        primaryCta={{ label: 'Start Boxing Training', to: '#online-programs' }}
        secondaryCta={{ label: 'Explore Video Lessons', to: '#video-lessons' }}
        accent="crimson"
        minHeight="min-h-[82vh]"
        stats={[
          { value: `${lessons.length}+`, label: 'Video Lessons' },
          { value: `${liveClasses.length}`, label: 'Live Weekly Classes' },
          { value: '3 Levels', label: 'Beginner to Advanced' },
        ]}
      />

      {/* Quick Action Bar */}
      <div className="bg-[#0f0f12] border-y border-white/8 py-3.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-center gap-3 text-xs">
          <a href="#online-programs" className="px-4 py-2 rounded-full bg-[#18181c] border border-white/10 hover:border-[#F44336] font-bold uppercase tracking-wider">Programs</a>
          <a href="#video-lessons" className="px-4 py-2 rounded-full bg-[#18181c] border border-white/10 hover:border-[#F44336] font-bold uppercase tracking-wider">Video Lessons</a>
          <a href="#live-classes" className="px-4 py-2 rounded-full bg-[#18181c] border border-white/10 hover:border-[#F44336] font-bold uppercase tracking-wider">Live Classes</a>
          <a href="#online-coaches" className="px-4 py-2 rounded-full bg-[#18181c] border border-white/10 hover:border-[#F44336] font-bold uppercase tracking-wider">Meet Our Coaches</a>
          <a href="#safety-guide" className="px-4 py-2 rounded-full bg-[#18181c] border border-white/10 hover:border-[#C6FF00] font-bold uppercase tracking-wider">Safety Guide</a>
        </div>
      </div>

      {/* Continue Watching Bar */}
      {lastWatched && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
          <div className="bg-[#161010] border border-[#F44336]/35 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <img
                src={getMedia(lastWatched.imageKey)}
                alt={lastWatched.title}
                className="w-20 h-16 rounded-xl object-cover object-top border border-white/10 shrink-0"
              />
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F44336]">
                  Continue Watching · {completedLessons.length}/{lessons.length} Completed
                </span>
                <h3 className="font-display text-2xl font-bold uppercase text-white leading-tight">
                  {lastWatched.title}
                </h3>
                <p className="text-xs text-zinc-400">
                  {lastWatched.category} · {lastWatched.level} · {lastWatched.duration}
                </p>
              </div>
            </div>
            <Button variant="crimson" icon={Play} onClick={() => openLesson(lastWatched)}>
              Resume Lesson
            </Button>
          </div>
        </section>
      )}

      {/* B. 3 Boxing Levels */}
      <section id="online-programs" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <SectionHeading
          eyebrow="Structured Online Curriculum"
          title="Boxing Training"
          accentWord="Levels"
          accent="crimson"
          description="Clear progression separating non-contact fitness boxing and technical skill drills from supervised in-person sparring."
          className="mb-10"
        />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {ONLINE_BOXING_LEVELS.map((lvl, idx) => (
            <div
              key={lvl.id}
              className={`rounded-3xl p-7 border flex flex-col justify-between ${
                idx === 2 ? 'bg-[#181010] border-[#F44336]/45' : 'bg-[#151515] border-white/10'
              }`}
            >
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F44336]">
                  {lvl.tag}
                </span>
                <h3 className="font-display text-3xl font-extrabold uppercase text-white mt-1.5">{lvl.name}</h3>
                <p className="text-xs text-zinc-400 mt-1">
                  {lvl.duration} · {lvl.sessions} guided sessions
                </p>
                <p className="text-sm text-zinc-300 mt-3 leading-relaxed">{lvl.summary}</p>
                <ul className="mt-5 space-y-2 text-sm text-zinc-200">
                  {lvl.skills.map((s) => (
                    <li key={s} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#C6FF00] shrink-0" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 pt-4 border-t border-white/8 space-y-3">
                <p className="text-[11px] text-amber-300">{lvl.safetyNote}</p>
                <Button
                  variant={idx === 2 ? 'crimson' : 'outlineCrimson'}
                  fullWidth
                  onClick={() => {
                    setLevel(lvl.name.split(' ')[0])
                    document.getElementById('video-lessons')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                >
                  Filter {lvl.name.split(' ')[0]} Lessons
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* C. Online Boxing Video Lessons */}
      <section id="video-lessons" className="py-20 bg-[#0d0d0d] border-y border-white/8 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Step-by-Step Tutorials"
            title="Video Lesson"
            accentWord="Library"
            accent="crimson"
            description="Sample lesson library with search, category & level filters, completion tracking, bookmarks, and Next Lesson navigation. Connect licensed MP4/HLS URLs for live video streaming."
          />

          <div className="mt-8 flex flex-col lg:flex-row gap-3">
            <div className="flex-1">
              <SearchBar value={search} onChange={setSearch} placeholder="Search boxing lessons..." />
            </div>
            <div className="grid grid-cols-2 sm:flex gap-3">
              <FilterDropdown
                label="Category"
                value={category}
                onChange={setCategory}
                options={VIDEO_CATEGORIES.map((c) => ({ value: c, label: c === 'All' ? 'All Categories' : c }))}
                className="sm:w-52"
              />
              <FilterDropdown
                label="Level"
                value={level}
                onChange={setLevel}
                options={['All', 'Beginner', 'Intermediate', 'Advanced'].map((l) => ({ value: l, label: l === 'All' ? 'All Levels' : l }))}
                className="sm:w-44"
              />
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredLessons.map((lesson) => {
              const isDone = completedLessons.includes(lesson.id)
              const isSaved = bookmarkedLessons.includes(lesson.id)
              return (
                <article
                  key={lesson.id}
                  className="bg-[#161616] border border-white/8 hover:border-[#F44336]/50 rounded-2xl overflow-hidden flex flex-col transition-colors"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-black">
                    <img
                      src={getMedia(lesson.imageKey)}
                      alt={lesson.title}
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-black/35 flex items-center justify-center">
                      <button
                        type="button"
                        onClick={() => openLesson(lesson)}
                        aria-label={`Open ${lesson.title}`}
                        className="w-12 h-12 rounded-full bg-[#F44336] text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform cursor-pointer"
                      >
                        <Play className="w-5 h-5 fill-white ml-0.5" />
                      </button>
                    </div>
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/75 text-[10px] font-bold uppercase text-white">
                      {lesson.level}
                    </span>
                    <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded-md bg-black/80 text-[11px] font-semibold text-white inline-flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#C6FF00]" />
                      {lesson.duration}
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[#F44336]">
                        {lesson.category}
                      </div>
                      <h3 className="font-display text-xl font-bold uppercase text-white mt-1 leading-tight">
                        {lesson.title}
                      </h3>
                      <p className="text-xs text-zinc-400 mt-2 line-clamp-2">{lesson.summary}</p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-white/8 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          toggleLessonComplete(lesson.id)
                          showToast(isDone ? 'Lesson marked incomplete.' : 'Lesson marked complete!', 'success')
                        }}
                        className={`inline-flex items-center gap-1.5 text-xs font-bold cursor-pointer ${
                          isDone ? 'text-[#C6FF00]' : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        {isDone ? 'Completed' : 'Mark Done'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          toggleLessonBookmark(lesson.id)
                          showToast(isSaved ? 'Removed from bookmarks.' : 'Lesson bookmarked!', 'info')
                        }}
                        aria-label="Bookmark lesson"
                        className={`p-1.5 rounded-lg cursor-pointer ${
                          isSaved ? 'bg-[#C6FF00]/15 text-[#C6FF00]' : 'bg-white/5 text-zinc-400 hover:text-white'
                        }`}
                      >
                        <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-[#C6FF00]' : ''}`} />
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* D. Live Online Boxing Classes */}
      <section id="live-classes" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <SectionHeading
          eyebrow="Virtual Classroom"
          title="Live Online"
          accentWord="Boxing Classes"
          accent="crimson"
          description="Book upcoming virtual sessions (IST timings) in demo mode. Real video conferencing requires a configured live-streaming provider."
          className="mb-10"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {liveClasses.map((cls) => {
            const isBooked = liveBookings.includes(cls.id)
            const seatsLeft = Math.max(0, cls.capacity - cls.booked)
            return (
              <div key={cls.id} className="bg-[#151515] border border-white/10 rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${STATUS_STYLES[cls.status] || STATUS_STYLES.Upcoming}`}>
                      {cls.status}
                    </span>
                    <span className="text-xs text-zinc-400">{cls.level}</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold uppercase text-white leading-tight">
                    {cls.title}
                  </h3>
                  <p className="text-xs text-zinc-400 mt-1">
                    Coach {cls.coach} · {cls.category} · {cls.duration}
                  </p>
                  <div className="mt-4 bg-[#101010] border border-white/8 rounded-xl p-3 text-xs space-y-1 text-zinc-300">
                    <div><strong className="text-white">Date:</strong> {formatDate(cls.date)} · {cls.time}</div>
                    <div><strong className="text-white">Available Seats:</strong> {seatsLeft} / {cls.capacity}</div>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {cls.status === 'Live Now' ? (
                    <Button variant="crimson" fullWidth icon={Video} onClick={() => setJoinClassModal(cls)}>
                      Join Class (Demo)
                    </Button>
                  ) : isBooked ? (
                    <>
                      <Button
                        variant="secondary"
                        size="sm"
                        className="flex-1"
                        icon={Bell}
                        onClick={() => showToast(`Reminder set for ${cls.title} (${cls.time}).`, 'info', 'Reminder Active')}
                      >
                        Remind Me
                      </Button>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => {
                          cancelLiveClass(cls.id)
                          showToast(`Cancelled booking for ${cls.title}.`, 'info')
                        }}
                      >
                        Cancel
                      </Button>
                    </>
                  ) : (
                    <Button
                      variant="outlineCrimson"
                      fullWidth
                      disabled={cls.status === 'Full' || cls.status === 'Completed'}
                      onClick={() => {
                        const res = bookLiveClass(cls.id)
                        if (res.ok) showToast(`Seat reserved for ${cls.title}!`, 'success', 'Booked (Demo)')
                        else showToast(res.error, 'warning')
                      }}
                    >
                      {cls.status === 'Completed' ? 'Completed' : cls.status === 'Full' ? 'Class Full' : 'Book Live Class'}
                    </Button>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* E. Personal Online Boxing Coach */}
      <section id="online-coaches" className="py-20 bg-[#0d0d0d] border-y border-white/8 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <SectionHeading
              eyebrow="1-on-1 Online Guidance"
              title="Boxing"
              accentWord="Coaches"
              accent="crimson"
            />
            <Link to="/member/boxing">
              <Button variant="crimson" icon={Swords} iconPosition="right">
                Open My Boxing Dashboard
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {boxingCoaches.map((coach) => (
              <div key={coach.id} className="bg-[#161616] border border-white/10 rounded-2xl p-5 flex flex-col justify-between">
                <div className="flex items-center gap-4">
                  <img
                    src={getMedia(coach.imageKey)}
                    alt={coach.name}
                    className="w-16 h-16 rounded-xl object-cover object-top border border-white/10"
                  />
                  <div>
                    <h3 className="font-display text-2xl font-bold uppercase text-white">{coach.name}</h3>
                    <p className="text-xs text-[#F44336] font-semibold">{coach.role}</p>
                    <p className="text-[11px] text-zinc-400 mt-0.5">{coach.availability}</p>
                  </div>
                </div>
                <p className="text-xs text-zinc-300 mt-4 leading-relaxed">{coach.bio}</p>
                <Button
                  size="sm"
                  variant="outlineCrimson"
                  className="mt-4"
                  fullWidth
                  onClick={() => {
                    bookQuickBoxingOrConsultation({
                      memberName: user?.name || 'Guest Member',
                      className: `Online Boxing Consult w/ ${coach.name}`,
                      day: 'Upcoming Slot',
                      time: coach.availability,
                      trainer: coach.name,
                      category: 'Boxing',
                    })
                    showToast(`Online coaching requested with ${coach.name} (demo).`, 'success', 'Requested')
                  }}
                >
                  Request Online Coaching
                </Button>
              </div>
            ))}
          </div>

          {coachFeedback.length > 0 && (
            <div className="bg-[#151515] border border-white/10 rounded-2xl p-5">
              <div className="text-xs font-bold uppercase tracking-wider text-[#C6FF00] mb-3">
                Latest Sample Coach Feedback
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {coachFeedback.slice(0, 2).map((fb) => (
                  <div key={fb.id} className="bg-[#101010] border border-white/8 rounded-xl p-4 text-xs">
                    <div className="font-bold text-white">{fb.author} · <span className="text-zinc-500">{formatDate(fb.date)}</span></div>
                    <p className="text-zinc-300 mt-1">{fb.note}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* G. Boxing Safety Section */}
      <section id="safety-guide" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="bg-[#160f0e] border border-[#F44336]/40 rounded-3xl p-7 sm:p-10">
          <div className="flex items-center gap-3 mb-6">
            <ShieldAlert className="w-7 h-7 text-[#F44336]" />
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-white">
              Boxing Safety <span className="text-[#F44336]">Checklist</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {BOXING_SAFETY_CHECKLIST.map((item) => (
              <div key={item.title} className="bg-[#0e0b0b] border border-white/8 rounded-2xl p-4">
                <div className="font-display text-xl font-bold uppercase text-white">{item.title}</div>
                <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lesson Player Modal */}
      <Modal
        isOpen={Boolean(activeLesson)}
        onClose={() => setActiveLesson(null)}
        title={activeLesson?.title}
        subtitle={`${activeLesson?.category} · ${activeLesson?.level} · ${activeLesson?.duration}`}
        size="lg"
        footer={
          <>
            <Button
              variant="secondary"
              onClick={() => {
                if (!activeLesson) return
                toggleLessonComplete(activeLesson.id)
                showToast('Updated lesson progress!', 'success')
              }}
            >
              {activeLesson && completedLessons.includes(activeLesson.id) ? 'Mark Incomplete' : 'Mark Completed'}
            </Button>
            {nextLesson && (
              <Button variant="crimson" icon={Swords} onClick={() => openLesson(nextLesson)}>
                Next Lesson
              </Button>
            )}
          </>
        }
      >
        {activeLesson && (
          <div className="space-y-4">
            <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 bg-black">
              <img
                src={getMedia(activeLesson.imageKey)}
                alt={activeLesson.title}
                className="w-full h-full object-cover object-top opacity-65"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-black/45">
                <Play className="w-12 h-12 text-[#F44336] mb-2" />
                <div className="font-display text-2xl font-bold uppercase text-white">
                  Sample Lesson Preview
                </div>
                <p className="text-xs text-zinc-300 mt-1 max-w-md">
                  Connect an actual MP4 or HLS video URL in <code className="text-[#C6FF00]">videoUrl</code> to enable streaming playback.
                </p>
              </div>
            </div>
            <p className="text-sm text-zinc-300">{activeLesson.summary}</p>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2">Step-by-Step Drills</h4>
              <ul className="space-y-2">
                {activeLesson.drills.map((d) => (
                  <li key={d} className="flex items-center gap-2 text-sm text-zinc-200 bg-[#111] border border-white/6 rounded-xl px-3.5 py-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#C6FF00] shrink-0" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </Modal>

      {/* Live Class Join Demo Modal */}
      <Modal
        isOpen={Boolean(joinClassModal)}
        onClose={() => setJoinClassModal(null)}
        title={`Virtual Classroom: ${joinClassModal?.title || ''}`}
        subtitle={`Coach ${joinClassModal?.coach} · ${joinClassModal?.time}`}
        footer={<Button variant="crimson" onClick={() => setJoinClassModal(null)}>Leave Preview</Button>}
      >
        <div className="text-center py-8 bg-[#0d0d0d] rounded-2xl border border-[#F44336]/30 px-6">
          <Video className="w-12 h-12 text-[#F44336] mx-auto mb-3" />
          <div className="font-display text-2xl font-bold uppercase text-white">Simulated Live Room</div>
          <p className="text-xs text-zinc-400 mt-2 max-w-md mx-auto">
            Live video calls and broadcasting require integrating a real provider (such as LiveKit, Agora, Zoom SDK, or Cloudflare Stream). Your booking is saved locally in demo mode.
          </p>
        </div>
      </Modal>
    </div>
  )
}
