import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export { gsap, ScrollTrigger }

export function useScrollReveal(selector = '[data-reveal]', deps = []) {
  const containerRef = useRef(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el || prefersReducedMotion()) return undefined
    const ctx = gsap.context(() => {
      const targets = el.querySelectorAll(selector)
      targets.forEach((node) => {
        gsap.fromTo(
          node,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: node,
              start: 'top 88%',
              once: true,
            },
          }
        )
      })
    }, containerRef)

    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return containerRef
}

export function useAnimatedCounter(target, duration = 1.4, active = true) {
  const [value, setValue] = useState(() => (prefersReducedMotion() ? target : 0))

  useEffect(() => {
    if (!active) return undefined
    if (prefersReducedMotion()) {
      setValue(target)
      return undefined
    }
    const obj = { val: 0 }
    const tween = gsap.to(obj, {
      val: target,
      duration,
      ease: 'power2.out',
      onUpdate: () => setValue(Math.round(obj.val)),
    })
    return () => tween.kill()
  }, [target, duration, active])

  return value
}
