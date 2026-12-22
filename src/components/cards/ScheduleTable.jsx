import { Clock, MapPin, User, Users } from 'lucide-react'
import Button from '../common/Button'

const LEVEL_BADGE = {
  Beginner: 'bg-emerald-500/15 text-emerald-300',
  Intermediate: 'bg-[#C6FF00]/15 text-[#C6FF00]',
  Advanced: 'bg-[#F44336]/15 text-[#F44336]',
}

export default function ScheduleTable({ classes = [], onBook, bookedClassKeys = new Set() }) {
  if (!classes.length) {
    return (
      <div className="bg-[#151515] border border-white/8 rounded-2xl p-12 text-center">
        <p className="font-display text-2xl uppercase text-white">No classes match your filter</p>
        <p className="text-sm text-zinc-400 mt-1">Try selecting another day or category filter above.</p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-white/8 bg-[#151515]">
      <table className="w-full text-left border-collapse min-w-[780px]">
        <thead>
          <tr className="border-b border-white/10 bg-[#111111] text-[11px] font-bold uppercase tracking-wider text-zinc-400">
            <th className="px-5 py-4">Day &amp; Time</th>
            <th className="px-5 py-4">Class &amp; Category</th>
            <th className="px-5 py-4">Trainer</th>
            <th className="px-5 py-4">Level</th>
            <th className="px-5 py-4">Seats Left</th>
            <th className="px-5 py-4 text-right">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/6">
          {classes.map((cls) => {
            const seatsLeft = Math.max(0, cls.totalSeats - cls.bookedSeats)
            const isFull = seatsLeft === 0
            const isBooked = bookedClassKeys.has(`${cls.className}-${cls.day}-${cls.time}`)
            const isBoxing = cls.category === 'Boxing'

            return (
              <tr key={cls.id} className="hover:bg-white/[0.03] transition-colors">
                <td className="px-5 py-4 align-middle">
                  <div className="text-sm font-bold text-white">{cls.day}</div>
                  <div className="text-xs text-zinc-400 inline-flex items-center gap-1 mt-0.5">
                    <Clock className="w-3.5 h-3.5 text-[#C6FF00]" />
                    {cls.time}
                  </div>
                </td>
                <td className="px-5 py-4 align-middle">
                  <div className="font-display text-xl font-bold uppercase text-white leading-tight">
                    {cls.className}
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                        isBoxing ? 'bg-[#F44336]/18 text-[#F44336]' : 'bg-white/8 text-zinc-300'
                      }`}
                    >
                      {cls.category}
                    </span>
                    {cls.zone && (
                      <span className="text-[11px] text-zinc-500 inline-flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {cls.zone}
                      </span>
                    )}
                  </div>
                </td>
                <td className="px-5 py-4 align-middle text-sm text-zinc-300">
                  <span className="inline-flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-zinc-500" />
                    {cls.trainer}
                  </span>
                </td>
                <td className="px-5 py-4 align-middle">
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${LEVEL_BADGE[cls.level] || LEVEL_BADGE.Beginner}`}>
                    {cls.level}
                  </span>
                </td>
                <td className="px-5 py-4 align-middle">
                  <div className="inline-flex items-center gap-1.5 text-sm font-semibold">
                    <Users className={`w-4 h-4 ${seatsLeft <= 3 ? 'text-[#F44336]' : 'text-[#C6FF00]'}`} />
                    <span className={seatsLeft <= 3 ? 'text-[#F44336]' : 'text-white'}>{seatsLeft}</span>
                    <span className="text-xs text-zinc-500">/ {cls.totalSeats}</span>
                  </div>
                </td>
                <td className="px-5 py-4 align-middle text-right">
                  {isBooked ? (
                    <span className="inline-flex items-center px-3 py-1.5 rounded-lg bg-[#C6FF00]/12 text-[#C6FF00] text-xs font-bold uppercase tracking-wider border border-[#C6FF00]/30">
                      Booked
                    </span>
                  ) : (
                    <Button
                      size="sm"
                      variant={isBoxing ? 'crimson' : 'primary'}
                      disabled={isFull}
                      onClick={() => onBook?.(cls)}
                    >
                      {isFull ? 'Full' : 'Book Class'}
                    </Button>
                  )}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
