// Core
import type { PropsWithChildren } from 'react'
// Types
import type { ContactItem } from '@/src/types/portfolio'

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
