'use client'

// Core
import gsap from 'gsap'
import { useEffect, useRef } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
// Types
import type { ExperienceTimelineProps } from '@/src/types/props'
// Style
import '@/src/styles/components/ui/ExperienceTimeline.css'

gsap.registerPlugin(ScrollTrigger)

export function ExperienceTimeline({ items }: ExperienceTimelineProps) {
    const rootRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const root = rootRef.current
        if (!root) return

        const reducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches
        if (reducedMotion) return

        const ctx = gsap.context(() => {
            gsap.fromTo(
                '.experience-timeline-progress',
                { scaleY: 0 },
                {
                    scaleY: 1,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: root,
                        start: 'top 70%',
                        end: 'bottom 60%',
                        scrub: true,
                    },
                }
            )

            const entries = gsap.utils.toArray<HTMLElement>(
                '.experience-timeline-item'
            )

            for (const entry of entries) {
                const card = entry.querySelector('.experience-timeline-card')

                gsap.fromTo(
                    entry,
                    { opacity: 0, y: 28 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.7,
                        ease: 'power2.out',
                        scrollTrigger: {
                            trigger: entry,
                            start: 'top 82%',
                            once: true,
                        },
                    }
                )

                if (card) {
                    gsap.fromTo(
                        card,
                        { borderColor: 'rgba(163,163,163,0.25)' },
                        {
                            borderColor: 'rgba(163,163,163,0.55)',
                            duration: 0.4,
                            scrollTrigger: {
                                trigger: entry,
                                start: 'top 65%',
                                end: 'bottom 45%',
                                toggleActions: 'play reverse play reverse',
                            },
                        }
                    )
                }
            }
        }, root)

        return () => ctx.revert()
    }, [])

    return (
        <div ref={rootRef} className='experience-timeline'>
            <div className='experience-timeline-track' aria-hidden='true'>
                <div className='experience-timeline-progress' />
            </div>
            <ol className='experience-timeline-list'>
                {items.map((item) => (
                    <li
                        key={`${item.company}-${item.role}-${item.period}`}
                        className='experience-timeline-item'
                    >
                        <article className='experience-timeline-card'>
                            <div className='experience-timeline-header'>
                                <div>
                                    <p className='experience-timeline-period'>
                                        {item.period}
                                    </p>
                                    <h3 className='experience-timeline-role'>
                                        {item.role}
                                    </h3>
                                    <p className='experience-timeline-company'>
                                        {item.company} · {item.location}
                                    </p>
                                </div>
                            </div>
                            <ul className='cv-bullet-list'>
                                {item.bullets.map((bullet) => (
                                    <li key={bullet}>{bullet}</li>
                                ))}
                            </ul>
                        </article>
                    </li>
                ))}
            </ol>
        </div>
    )
}
