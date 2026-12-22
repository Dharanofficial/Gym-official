import { ChevronDown } from 'lucide-react'
import { cn } from '../../utils/helpers'

export default function FilterDropdown({ label, value, onChange, options = [], className = '' }) {
  return (
    <div className={cn('relative', className)}>
      {label && <span className="sr-only">{label}</span>}
      <select
        aria-label={label || 'Filter'}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none w-full bg-[#151515] border border-white/10 hover:border-white/20 focus:border-[#C6FF00] focus:ring-2 focus:ring-[#C6FF00]/20 rounded-xl pl-4 pr-10 py-2.5 text-sm text-white outline-none transition-all cursor-pointer"
      >
        {options.map((opt) =>
          typeof opt === 'string' ? (
            <option key={opt} value={opt} className="bg-[#151515] text-white">
              {opt}
            </option>
          ) : (
            <option key={opt.value} value={opt.value} className="bg-[#151515] text-white">
              {opt.label}
            </option>
          )
        )}
      </select>
      <ChevronDown className="w-4 h-4 text-zinc-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
    </div>
  )
}
