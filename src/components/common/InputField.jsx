import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { cn } from '../../utils/helpers'

export default function InputField({
  label,
  type = 'text',
  error,
  hint,
  icon: Icon,
  className = '',
  inputClassName = '',
  id,
  as = 'input',
  rows = 4,
  options = [],
  ...props
}) {
  const [showPassword, setShowPassword] = useState(false)
  const isPassword = type === 'password'
  const resolvedType = isPassword ? (showPassword ? 'text' : 'password') : type

  const baseInputClasses = cn(
    'w-full bg-[#151515] border rounded-xl text-sm text-white placeholder:text-zinc-500 transition-all duration-200 outline-none',
    'focus:border-[#C6FF00] focus:ring-2 focus:ring-[#C6FF00]/20',
    error ? 'border-[#F44336]' : 'border-white/10 hover:border-white/20',
    Icon ? 'pl-10 pr-4' : 'px-4',
    isPassword && 'pr-11',
    as === 'textarea' ? 'py-3 resize-y min-h-[110px]' : 'py-2.5',
    inputClassName
  )

  return (
    <div className={cn('space-y-1.5', className)}>
      {label && (
        <label htmlFor={id} className="block text-xs font-semibold uppercase tracking-wider text-zinc-300">
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && as !== 'textarea' && (
          <Icon className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        )}
        {as === 'textarea' ? (
          <textarea id={id} rows={rows} className={baseInputClasses} {...props} />
        ) : as === 'select' ? (
          <select id={id} className={cn(baseInputClasses, 'cursor-pointer')} {...props}>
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
        ) : (
          <input id={id} type={resolvedType} className={baseInputClasses} {...props} />
        )}
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((s) => !s)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        )}
      </div>
      {error && <p className="text-xs text-[#F44336] font-medium">{error}</p>}
      {!error && hint && <p className="text-xs text-zinc-500">{hint}</p>}
    </div>
  )
}
