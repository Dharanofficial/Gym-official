import { cn } from '../../utils/helpers'

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  icon: Icon,
  iconPosition = 'left',
  fullWidth = false,
  ...props
}) {
  const variants = {
    primary:
      'bg-[#C6FF00] text-[#080808] font-bold hover:bg-[#d6ff3d] active:scale-[0.98] shadow-[0_0_24px_-6px_rgba(198,255,0,0.45)]',
    crimson:
      'bg-[#F44336] text-white font-bold hover:bg-[#ff5649] active:scale-[0.98] shadow-[0_0_24px_-6px_rgba(244,67,54,0.45)]',
    secondary:
      'bg-[#202020] text-white border border-white/12 hover:bg-[#2a2a2a] hover:border-white/25 font-semibold',
    outline:
      'bg-transparent text-white border border-white/25 hover:border-[#C6FF00] hover:text-[#C6FF00] font-semibold',
    outlineCrimson:
      'bg-transparent text-white border border-[#F44336]/60 hover:bg-[#F44336]/15 hover:border-[#F44336] font-semibold',
    ghost: 'bg-transparent text-zinc-300 hover:text-white hover:bg-white/6 font-medium',
    danger: 'bg-red-500/15 text-red-400 border border-red-500/30 hover:bg-red-500/25 font-semibold',
  }

  const sizes = {
    sm: 'px-3.5 py-2 text-xs rounded-lg gap-1.5',
    md: 'px-5 py-2.5 text-sm rounded-xl gap-2',
    lg: 'px-7 py-3.5 text-sm md:text-base rounded-xl gap-2.5',
  }

  return (
    <button
      type={type}
      className={cn(
        'inline-flex items-center justify-center uppercase tracking-wider transition-all duration-200 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed select-none whitespace-nowrap',
        variants[variant] || variants.primary,
        sizes[size] || sizes.md,
        fullWidth && 'w-full',
        className
      )}
      {...props}
    >
      {Icon && iconPosition === 'left' && <Icon className="w-4 h-4 shrink-0" />}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && <Icon className="w-4 h-4 shrink-0" />}
    </button>
  )
}
