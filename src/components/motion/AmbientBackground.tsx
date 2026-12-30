'use client'

// Core
import gsap from 'gsap'
import { useEffect, useRef } from 'react'
// Style
import '@/src/styles/components/motion/AmbientBackground.css'

export function AmbientBackground() {
    const rootRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const root = rootRef.current
        if (!root) return

        const reducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches
        if (reducedMotion) return

        const ctx = gsap.context(() => {
            gsap.to('.ambient-orb-primary', {
                x: 48,
                y: -32,
                scale: 1.08,
                duration: 9,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
            })

            gsap.to('.ambient-orb-secondary', {
                x: -40,
                y: 36,
                scale: 0.94,
                duration: 11,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
            })
        }, root)

        return () => ctx.revert()
    }, [])

    return (
        <div ref={rootRef} aria-hidden='true' className='ambient-background'>
            <div className='ambient-orb-primary' />
            <div className='ambient-orb-secondary' />
        </div>
    )
}
