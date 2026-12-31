'use client'

// Core
import gsap from 'gsap'
import { Fragment, useEffect, useRef } from 'react'
// Types
import type { SplitTextProps } from '@/src/types/props'
// Style
import '@/src/styles/components/motion/SplitText.css'

export function SplitText({
    text,
    className = '',
    as: Tag = 'span',
}: SplitTextProps) {
    const rootRef = useRef<HTMLElement>(null)

    useEffect(() => {
        const root = rootRef.current
        if (!root) return

        const reducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches
        if (reducedMotion) return

        const chars = root.querySelectorAll<HTMLElement>('[data-split-char]')

        const ctx = gsap.context(() => {
            gsap.fromTo(
                chars,
                { opacity: 0, y: 24, filter: 'blur(6px)' },
                {
                    opacity: 1,
                    y: 0,
                    filter: 'blur(0px)',
                    duration: 0.45,
                    ease: 'power2.out',
                    stagger: 0.022,
                    clearProps: 'filter,transform',
                }
            )
        }, root)

        return () => ctx.revert()
    }, [text])

    const words = text.split(' ')

    return (
        <Tag ref={rootRef as never} className={className} aria-label={text}>
            {words.map((word, wordIndex) => (
                <Fragment key={`${word}-${wordIndex}`}>
                    {wordIndex > 0 && ' '}
                    <span className='split-word' aria-hidden='true'>
                        {Array.from(word).map((char, charIndex) => (
                            <span
                                key={`${char}-${charIndex}`}
                                data-split-char
                                className='split-char'
                            >
                                {char}
                            </span>
                        ))}
                    </span>
                </Fragment>
            ))}
        </Tag>
    )
}
