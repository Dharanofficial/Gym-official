import { useMemo, useState } from 'react'
import { CalendarCheck2 } from 'lucide-react'
import SectionHeading from '../../components/common/SectionHeading'
import ScheduleTable from '../../components/cards/ScheduleTable'
import SearchBar from '../../components/common/SearchBar'
import FilterDropdown from '../../components/common/FilterDropdown'
import { DAYS_OF_WEEK, SCHEDULE_CATEGORIES } from '../../data/schedule'
import { useGymData } from '../../context/GymDataContext'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'

export default function SchedulePage() {
  const { schedule, bookings, bookScheduleClass } = useGymData()
  const { user } = useAuth()
  const { showToast } = useToast()

  const [selectedDay, setSelectedDay] = useState('All')
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    return schedule.filter((slot) => {
      const matchDay = selectedDay === 'All' || slot.day === selectedDay
      const matchCat = category === 'All' || slot.category === category
      const matchSearch =
        !search.trim() ||
        slot.className.toLowerCase().includes(search.toLowerCase()) ||
        slot.trainer.toLowerCase().includes(search.toLowerCase()) ||
        slot.category.toLowerCase().includes(search.toLowerCase())
      return matchDay && matchCat && matchSearch
    })
  }, [schedule, selectedDay, category, search])

  const bookedKeys = useMemo(
    () =>
      new Set(
        bookings
          .filter((b) => b.member === (user?.name || 'Guest Member'))
          .map((b) => `${b.className}-${b.day}-${b.time}`)
      ),
    [bookings, user]
  )

  const handleBook = (slot) => {
    const res = bookScheduleClass(slot, user?.name || 'Guest Member')
    if (res.ok) {
      showToast(
        `${slot.className} on ${slot.day} (${slot.time}) reserved!`,
        'success',
        'Seat Confirmed (Demo)'
      )
    } else {
      showToast(res.error, 'warning', 'Booking Notice')
    }
  }

  return (
    <div className="bg-[#080808] text-white pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Monday – Sunday Timetable"
            title="Weekly Workout"
            accentWord="Schedule"
            description="Reserve your spot in boxing rounds, bodybuilding sessions, heavy strength clinics, CrossFit, cardio labs, and mobility yoga."
          />
          <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#151515] border border-white/10 text-xs text-zinc-300 shrink-0">
            <CalendarCheck2 className="w-4 h-4 text-[#C6FF00]" />
            <span>
              Your demo bookings:{' '}
              <strong className="text-white">
                {bookings.filter((b) => b.member === (user?.name || 'Guest Member')).length}
              </strong>
            </span>
          </div>
        </div>

        {/* Day Tabs */}
        <div className="mt-10 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {['All', ...DAYS_OF_WEEK].map((day) => (
            <button
              key={day}
              type="button"
              onClick={() => setSelectedDay(day)}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border whitespace-nowrap cursor-pointer transition-colors ${
                selectedDay === day
                  ? 'bg-[#C6FF00] text-[#080808] border-[#C6FF00]'
                  : 'bg-[#151515] text-zinc-300 border-white/10 hover:border-white/25'
              }`}
            >
              {day === 'All' ? 'All Week' : day.slice(0, 3)}
            </button>
          ))}
        </div>

        {/* Search + Category Filter */}
        <div className="mt-4 flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <SearchBar
              value={search}
              onChange={setSearch}
              placeholder="Search by class name, coach, or discipline..."
            />
          </div>
          <FilterDropdown
            label="Category Filter"
            value={category}
            onChange={setCategory}
            options={SCHEDULE_CATEGORIES.map((c) => ({ value: c, label: c === 'All' ? 'All Categories' : c }))}
            className="sm:w-56"
          />
        </div>

        <div className="mt-6">
          <ScheduleTable classes={filtered} onBook={handleBook} bookedClassKeys={bookedKeys} />
        </div>
      </div>
    </div>
  )
}
