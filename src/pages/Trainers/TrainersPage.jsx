import { useMemo, useState } from 'react'
import { Award, Calendar, CheckCircle2, Star } from 'lucide-react'
import SectionHeading from '../../components/common/SectionHeading'
import SearchBar from '../../components/common/SearchBar'
import TrainerCard from '../../components/cards/TrainerCard'
import Modal from '../../components/common/Modal'
import Button from '../../components/common/Button'
import { TRAINER_CATEGORIES } from '../../data/trainers'
import { useGymData } from '../../context/GymDataContext'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { getMedia } from '../../data/media'

export default function TrainersPage() {
  const { trainers, bookQuickBoxingOrConsultation } = useGymData()
  const { user } = useAuth()
  const { showToast } = useToast()

  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)

  const filtered = useMemo(() => {
    return trainers.filter((t) => {
      const matchCat = category === 'All' || t.category === category
      const matchSearch =
        !search.trim() ||
        t.name.toLowerCase().includes(search.toLowerCase()) ||
        t.role.toLowerCase().includes(search.toLowerCase()) ||
        t.bio.toLowerCase().includes(search.toLowerCase())
      return matchCat && matchSearch
    })
  }, [trainers, category, search])

  const handleBookConsultation = (trainer) => {
    bookQuickBoxingOrConsultation({
      memberName: user?.name || 'Guest Member',
      className: `Consultation w/ ${trainer.name}`,
      day: 'Upcoming Week',
      time: trainer.availability,
      trainer: trainer.name,
      category: 'Consultation',
    })
    showToast(`Consultation requested with ${trainer.name}. Saved to demo bookings.`, 'success', 'Booked')
    setSelected(null)
  }

  return (
    <div className="bg-[#080808] text-white pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="25+ Certified Specialists"
          title="Meet Our"
          accentWord="Coaching Team"
          description="World-class personal fitness trainers, bodybuilding coaches, strength specialists, boxing coaches, cardio experts, and nutritionists."
        />

        <div className="mt-10 space-y-4">
          <div className="max-w-md">
            <SearchBar
              value={search}
              onChange={setSearch}
              placeholder="Search coaches by name or specialty..."
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {TRAINER_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider border cursor-pointer transition-colors ${
                  category === cat
                    ? 'bg-[#C6FF00] text-[#080808] border-[#C6FF00]'
                    : 'bg-[#151515] text-zinc-300 border-white/10 hover:border-white/25'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((trainer) => (
            <TrainerCard
              key={trainer.id}
              trainer={trainer}
              onViewProfile={setSelected}
              onBook={handleBookConsultation}
            />
          ))}
        </div>
        {!filtered.length && (
          <div className="mt-8 bg-[#151515] border border-white/8 rounded-2xl p-12 text-center">
            <h3 className="font-display text-2xl uppercase text-white">No trainers match your search</h3>
          </div>
        )}
      </div>

      <Modal
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.name}
        subtitle={selected?.role}
        footer={
          <>
            <Button variant="secondary" onClick={() => setSelected(null)}>
              Close
            </Button>
            <Button onClick={() => handleBookConsultation(selected)}>Book Consultation</Button>
          </>
        }
      >
        {selected && (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row gap-5">
              <img
                src={getMedia(selected.imageKey)}
                alt={selected.name}
                className="w-full sm:w-44 h-48 object-cover rounded-xl border border-white/10 shrink-0"
              />
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-xs">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#C6FF00]/15 text-[#C6FF00] font-bold">
                    <Star className="w-3.5 h-3.5 fill-[#C6FF00]" />
                    {Number(selected.rating).toFixed(1)}
                  </span>
                  <span className="text-zinc-400">{selected.experience} Years Experience</span>
                  <span className="text-zinc-400">{selected.clients}+ Athletes Coached</span>
                </div>
                <p className="text-sm text-zinc-300 leading-relaxed">{selected.bio}</p>
                <div className="inline-flex items-center gap-2 text-xs text-zinc-400">
                  <Calendar className="w-4 h-4 text-[#C6FF00]" />
                  Availability: <span className="text-white font-semibold">{selected.availability}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-white/8">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2">Certifications</h4>
                <ul className="space-y-1.5 text-sm text-zinc-200">
                  {(selected.certifications || []).map((c) => (
                    <li key={c} className="flex items-center gap-2">
                      <Award className="w-4 h-4 text-[#C6FF00]" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2">Core Specialties</h4>
                <ul className="space-y-1.5 text-sm text-zinc-200">
                  {(selected.specialties || []).map((s) => (
                    <li key={s} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#F44336]" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
