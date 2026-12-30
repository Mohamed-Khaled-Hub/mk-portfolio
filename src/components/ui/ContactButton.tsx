// Core
import type { ComponentType } from 'react'
// Icons
import {
    FaCheckDouble,
    FaEnvelope,
    FaGithub,
    FaLinkedin,
    FaLocationDot,
    FaPhone,
    FaShieldHalved,
} from 'react-icons/fa6'
// Types
import type { ContactButtonProps } from '@/src/types/props'
import type { ContactIconName } from '@/src/types/portfolio'
// Style
import '@/src/styles/components/ui/ContactButton.css'

type IconComponent = ComponentType<{ className?: string }>

const iconMap: Record<ContactIconName, IconComponent> = {
    location: FaLocationDot,
    phone: FaPhone,
    email: FaEnvelope,
    linkedin: FaLinkedin,
    github: FaGithub,
    availability: FaCheckDouble,
    military: FaShieldHalved,
}

export function ContactButton({ item }: ContactButtonProps) {
    const Icon = item.icon ? iconMap[item.icon] : null

    const content = (
        <>
            {Icon && <Icon className='contact-button-icon' />}
            <span className='cv-contact-label'>{item.label}:</span>
            <span className='contact-button-value'>{item.value}</span>
        </>
    )

    if (item.kind === 'email') {
        return (
            <a href={`mailto:${item.value}`} className='contact-button'>
                {content}
            </a>
        )
    }

    if (item.kind === 'phone') {
        const sanitized = item.value.replace(/[^+\d]/g, '')
        return (
            <a href={`tel:${sanitized}`} className='contact-button'>
                {content}
            </a>
        )
    }

    if (item.kind === 'url') {
        return (
            <a
                href={item.value}
                target='_blank'
                rel='noopener noreferrer'
                className='contact-button'
            >
                {content}
            </a>
        )
    }

    return <span className='contact-button'>{content}</span>
}
