import { Quote, Star } from 'lucide-react'

export default function TestimonialCard({ testimonial }) {
  return (
    <article className="bg-[#181818] border border-white/8 rounded-2xl p-6 flex flex-col justify-between relative">
      <Quote className="w-8 h-8 text-[#C6FF00]/25 absolute top-5 right-5" />
      <div>
        <div className="flex items-center gap-1 mb-4">
          {Array.from({ length: testimonial.rating || 5 }).map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-[#C6FF00] text-[#C6FF00]" />
          ))}
        </div>
        <p className="text-sm sm:text-base text-zinc-200 leading-relaxed">
          &ldquo;{testimonial.quote}&rdquo;
        </p>
      </div>
      <div className="mt-6 pt-4 border-t border-white/8 flex items-center justify-between gap-3">
        <div>
          <div className="font-display text-lg font-bold uppercase text-white">{testimonial.name}</div>
          <div className="text-xs text-zinc-400">{testimonial.role}</div>
        </div>
        {testimonial.result && (
          <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#C6FF00]/12 text-[#C6FF00] border border-[#C6FF00]/25 shrink-0">
            {testimonial.result}
          </span>
        )}
      </div>
    </article>
  )
}
