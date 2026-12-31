'use client'

// Core
import { useEffect, useRef, useState } from 'react'
// Types
import type { SectionNavProps } from '@/src/types/props'
// Style
import '@/src/styles/components/ui/SectionNav.css'

export function SectionNav({ sections, cvPdfHref }: SectionNavProps) {
    const [activeId, setActiveId] = useState(sections[0]?.id ?? '')
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const isNavigatingRef = useRef<string | null>(null)
    const navRef = useRef<HTMLElement>(null)

    useEffect(() => {
        const getActiveSection = () => {
            const offset = 140
            let currentId = sections[0]?.id ?? ''

            for (const section of sections) {
                const element = document.getElementById(section.id)
                if (!element) continue

                if (element.getBoundingClientRect().top <= offset) {
                    currentId = section.id
                }
            }

            const nearPageBottom =
                window.innerHeight + window.scrollY >=
                document.documentElement.scrollHeight - 40
            if (nearPageBottom && sections.length > 0) {
                currentId = sections[sections.length - 1].id
            }

            const navigatingId = isNavigatingRef.current
            if (navigatingId) {
                const target = document.getElementById(navigatingId)
                if (target) {
                    const rect = target.getBoundingClientRect()
                    const isTargetActive =
                        rect.top <= offset && rect.bottom > offset
                    const isTargetAtTop =
                        navigatingId === sections[0]?.id && window.scrollY <= 40
                    const isTargetAtBottom =
                        navigatingId === sections[sections.length - 1]?.id &&
                        nearPageBottom

                    if (isTargetActive || isTargetAtTop || isTargetAtBottom) {
                        isNavigatingRef.current = null
                        setActiveId(navigatingId)
                    }
                } else {
                    isNavigatingRef.current = null
                    setActiveId(currentId)
                }

                return
            }

            setActiveId((previousId) =>
                previousId === currentId ? previousId : currentId
            )
        }

        getActiveSection()
        window.addEventListener('scroll', getActiveSection, { passive: true })
        window.addEventListener('resize', getActiveSection)

        return () => {
            window.removeEventListener('scroll', getActiveSection)
            window.removeEventListener('resize', getActiveSection)
        }
    }, [sections])

    useEffect(() => {
        const handlePointerDown = (event: MouseEvent) => {
            if (!navRef.current?.contains(event.target as Node)) {
                setIsMenuOpen(false)
            }
        }

        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setIsMenuOpen(false)
        }

        window.addEventListener('mousedown', handlePointerDown)
        window.addEventListener('keydown', handleEscape)

        return () => {
            window.removeEventListener('mousedown', handlePointerDown)
            window.removeEventListener('keydown', handleEscape)
        }
    }, [])

    useEffect(() => {
        const clearNavigationLock = () => {
            isNavigatingRef.current = null
        }

        window.addEventListener('wheel', clearNavigationLock, { passive: true })
        window.addEventListener('touchmove', clearNavigationLock, {
            passive: true,
        })
        window.addEventListener('keydown', clearNavigationLock)

        return () => {
            window.removeEventListener('wheel', clearNavigationLock)
            window.removeEventListener('touchmove', clearNavigationLock)
            window.removeEventListener('keydown', clearNavigationLock)
        }
    }, [])

    const handleSectionChange = (sectionId: string) => {
        const element = document.getElementById(sectionId)
        if (!element) return

        isNavigatingRef.current = sectionId
        setActiveId(sectionId)
        setIsMenuOpen(false)

        if (sectionId === sections[0]?.id) {
            window.scrollTo({ top: 0, behavior: 'smooth' })
            return
        }

        element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }

    const activeSection =
        sections.find((section) => section.id === activeId) ?? sections[0]

    return (
        <nav ref={navRef} className='section-nav' aria-label='Primary'>
            <a
                className='section-nav-brand'
                href='#home'
                onClick={(event) => {
                    event.preventDefault()
                    handleSectionChange('home')
                }}
            >
                MK
            </a>

            <ul className='section-nav-list'>
                {sections.map((section) => (
                    <li key={section.id}>
                        <a
                            href={`#${section.id}`}
                            className={
                                activeId === section.id
                                    ? 'section-nav-link section-nav-link-active'
                                    : 'section-nav-link'
                            }
                            aria-current={
                                activeId === section.id ? 'true' : undefined
                            }
                            onClick={(event) => {
                                event.preventDefault()
                                handleSectionChange(section.id)
                            }}
                        >
                            {section.label}
                        </a>
                    </li>
                ))}
            </ul>

            <div className='section-nav-dropdown'>
                <button
                    type='button'
                    className='section-nav-dropdown-trigger'
                    aria-haspopup='listbox'
                    aria-expanded={isMenuOpen}
                    aria-label='Navigate to section'
                    onClick={() => setIsMenuOpen((open) => !open)}
                >
                    <span>{activeSection?.label ?? 'Navigate'}</span>
                    <svg
                        className={
                            isMenuOpen
                                ? 'section-nav-dropdown-arrow section-nav-dropdown-arrow-open'
                                : 'section-nav-dropdown-arrow'
                        }
                        viewBox='0 0 16 16'
                        fill='none'
                        aria-hidden='true'
                    >
                        <path
                            d='M3 6l5 5 5-5'
                            stroke='currentColor'
                            strokeWidth='1.5'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                        />
                    </svg>
                </button>

                <div
                    className={
                        isMenuOpen
                            ? 'section-nav-dropdown-menu section-nav-dropdown-menu-open'
                            : 'section-nav-dropdown-menu'
                    }
                    role='listbox'
                    aria-label='Sections'
                >
                    {sections.map((section) => (
                        <button
                            key={section.id}
                            type='button'
                            role='option'
                            aria-selected={activeId === section.id}
                            className={
                                activeId === section.id
                                    ? 'section-nav-dropdown-option section-nav-dropdown-option-active'
                                    : 'section-nav-dropdown-option'
                            }
                            onClick={() => handleSectionChange(section.id)}
                        >
                            {section.label}
                        </button>
                    ))}
                </div>
            </div>

            <a className='section-nav-download' href={cvPdfHref} download>
                Download CV
            </a>
        </nav>
    )
}
