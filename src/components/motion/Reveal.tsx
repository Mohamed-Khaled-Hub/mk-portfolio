'use client'

// Core
import gsap from 'gsap'
import { useEffect, useRef } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
// Types
import type { RevealProps } from '@/src/types/props'

gsap.registerPlugin(ScrollTrigger)

export function Reveal({
    children,
    className = '',
    delay = 0,
    y = 20,
}: RevealProps) {
    const ref = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const el = ref.current
        if (!el) return

        const reducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches
        if (reducedMotion) return

        const ctx = gsap.context(() => {
            gsap.fromTo(
                el,
                { opacity: 0, y },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.65,
                    delay,
                    ease: 'power2.out',
                    clearProps: 'transform',
                    scrollTrigger: {
                        trigger: el,
                        start: 'top 86%',
                        once: true,
                    },
                }
            )
        }, ref)

        return () => ctx.revert()
    }, [delay, y])

    return (
        <div ref={ref} className={className}>
            {children}
        </div>
    )
}
