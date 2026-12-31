// Types
import type { ContactButtonProps } from '@/src/types/props'
// Lib
import { contactButtonIconMap } from '@/src/lib/contactButtonIcons'
// Style
import '@/src/styles/components/ui/ContactButton.css'

export function ContactButton({ item }: ContactButtonProps) {
    const Icon = item.icon ? contactButtonIconMap[item.icon] : null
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
