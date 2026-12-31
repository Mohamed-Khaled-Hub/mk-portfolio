// Core
import type { PropsWithChildren } from 'react'
// Types
import type { Cv } from '@/src/types/cv'
import type { ContactItem } from '@/src/types/portfolio'
import type { HomePageSection } from '@/src/types/navigation'

export type RevealProps = PropsWithChildren & {
    className?: string
    delay?: number
    y?: number
}

export type ContactButtonProps = {
    item: ContactItem
}

export type SkillChipProps = {
    label: string
}

export type SectionNavProps = {
    sections: HomePageSection[]
    cvPdfHref: string
}

export type ExperienceTimelineProps = {
    items: Cv['experience']
}

export type SplitTextProps = {
    text: string
    className?: string
    as?: 'h1' | 'p' | 'span'
}
