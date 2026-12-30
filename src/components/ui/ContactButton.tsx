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
    const icon = Icon && <Icon className='contact-button-icon' />

    if (item.kind === 'text') {
        return (
            <span
                className='contact-info'
                title={`${item.label}: ${item.value}`}
            >
                {icon}
                <span>{item.value}</span>
            </span>
        )
    }

    const href =
        item.kind === 'email'
            ? `mailto:${item.value}`
            : item.kind === 'phone'
              ? `tel:${item.value.replace(/[^+\d]/g, '')}`
              : item.value

    return (
        <a
            href={href}
            className='contact-button group'
            title={item.value}
            aria-label={`${item.label}: ${item.value}`}
            {...(item.kind === 'url'
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {})}
        >
            {icon}
            <span>{item.label}</span>
        </a>
    )
}
