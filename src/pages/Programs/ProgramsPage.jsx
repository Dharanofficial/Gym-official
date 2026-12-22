import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircle2, Clock, Flame, Users } from 'lucide-react'
import SectionHeading from '../../components/common/SectionHeading'
import SearchBar from '../../components/common/SearchBar'
import FilterDropdown from '../../components/common/FilterDropdown'
import ProgramCard from '../../components/cards/ProgramCard'
import Modal from '../../components/common/Modal'
import Button from '../../components/common/Button'
import { FITNESS_LEVELS, PROGRAM_CATEGORIES } from '../../data/programs'
import { useGymData } from '../../context/GymDataContext'
import { getMedia } from '../../data/media'

export default function ProgramsPage() {
  const { programs } = useGymData()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [level, setLevel] = useState('All')
  const [selected, setSelected] = useState(null)

  const filtered = useMemo(() => {
    return programs.filter((p) => {
      const matchSearch =
        !search.trim() ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.shortDesc.toLowerCase().includes(search.toLowerCase()) ||
        p.coach.toLowerCase().includes(search.toLowerCase())
      const matchCategory = category === 'All' || p.category === category
      const matchLevel = level === 'All' || p.level === level
      return matchSearch && matchCategory && matchLevel
    })
  }, [programs, search, category, level])

  return (
    <div className="bg-[#080808] text-white pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Training Library"
          title="Fitness &"
          accentWord="Bodybuilding Programs"
          description="Explore all 12 structured MR.GYM disciplines. Filter by goal, training category, or experience level to find your next training block."
        />

        {/* Controls */}
        <div className="mt-10 bg-[#141414] border border-white/8 rounded-2xl p-4 flex flex-col lg:flex-row gap-3 items-stretch lg:items-center">
          <div className="flex-1">
            <SearchBar
              value={search}
              onChange={setSearch}
              placeholder="Search programs (e.g. Powerlifting, CrossFit, Weight Loss)..."
            />
          </div>
          <div className="grid grid-cols-2 sm:flex gap-3">
            <FilterDropdown
              label="Category Filter"
              value={category}
              onChange={setCategory}
              options={PROGRAM_CATEGORIES.map((c) => ({ value: c, label: c === 'All' ? 'All Categories' : c }))}
              className="sm:w-48"
            />
            <FilterDropdown
              label="Fitness Level Filter"
              value={level}
              onChange={setLevel}
              options={FITNESS_LEVELS.map((l) => ({ value: l, label: l === 'All' ? 'All Levels' : l }))}
              className="sm:w-44"
            />
          </div>
        </div>

        {/* Category Pills */}
        <div className="mt-5 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {PROGRAM_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap border transition-colors cursor-pointer ${
                category === cat
                  ? 'bg-[#C6FF00] text-[#080808] border-[#C6FF00]'
                  : 'bg-[#151515] text-zinc-300 border-white/10 hover:border-white/25'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Count */}
        <div className="mt-6 flex items-center justify-between text-xs text-zinc-400">
          <span>
            Showing <strong className="text-white">{filtered.length}</strong> of {programs.length} programs
          </span>
          {(search || category !== 'All' || level !== 'All') && (
            <button
              type="button"
              onClick={() => {
                setSearch('')
                setCategory('All')
                setLevel('All')
              }}
              className="text-[#C6FF00] font-semibold hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((prog) => (
              <ProgramCard key={prog.id} program={prog} onExplore={setSelected} />
            ))}
          </div>
        ) : (
          <div className="mt-10 bg-[#141414] border border-white/8 rounded-2xl p-12 text-center">
            <h3 className="font-display text-3xl uppercase text-white">No Programs Found</h3>
            <p className="text-sm text-zinc-400 mt-2">Adjust your search term, category, or fitness level filter.</p>
          </div>
        )}
      </div>

      <Modal
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.name}
        subtitle={`${selected?.category} · ${selected?.level}`}
        footer={
          <>
            <Button variant="secondary" onClick={() => setSelected(null)}>
              Close
            </Button>
            <Button
              onClick={() => {
                setSelected(null)
                navigate('/schedule')
              }}
            >
              Book in Schedule
            </Button>
          </>
        }
      >
        {selected && (
          <div className="space-y-4">
            <img
              src={getMedia(selected.imageKey)}
              alt={selected.name}
              className="w-full h-56 object-cover rounded-xl border border-white/10"
            />
            <p className="text-sm text-zinc-300 leading-relaxed">{selected.shortDesc}</p>
            <div className="grid grid-cols-3 gap-3 text-xs">
              <div className="bg-[#121212] rounded-xl p-3 border border-white/8">
                <Clock className="w-4 h-4 text-[#C6FF00] mb-1" />
                <div className="text-white font-bold">{selected.duration}</div>
                <div className="text-zinc-500">Program Block</div>
              </div>
              <div className="bg-[#121212] rounded-xl p-3 border border-white/8">
                <Flame className="w-4 h-4 text-[#F44336] mb-1" />
                <div className="text-white font-bold">{selected.caloriesBurn}</div>
                <div className="text-zinc-500">Est. Output</div>
              </div>
              <div className="bg-[#121212] rounded-xl p-3 border border-white/8">
                <Users className="w-4 h-4 text-[#C6FF00] mb-1" />
                <div className="text-white font-bold">{selected.sessionsPerWeek}x / wk</div>
                <div className="text-zinc-500">Coach {selected.coach}</div>
              </div>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2">Program Highlights</h4>
              <ul className="space-y-2">
                {(selected.highlights || []).map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-zinc-200">
                    <CheckCircle2 className="w-4 h-4 text-[#C6FF00] shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
