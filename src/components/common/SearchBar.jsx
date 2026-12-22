import { Search, X } from 'lucide-react'
import { cn } from '../../utils/helpers'

export default function SearchBar({ value, onChange, placeholder = 'Search...', className = '' }) {
  return (
    <div className={cn('relative w-full', className)}>
      <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-[#151515] border border-white/10 hover:border-white/20 focus:border-[#C6FF00] focus:ring-2 focus:ring-[#C6FF00]/20 rounded-xl pl-10 pr-9 py-2.5 text-sm text-white placeholder:text-zinc-500 outline-none transition-all"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  )
}
