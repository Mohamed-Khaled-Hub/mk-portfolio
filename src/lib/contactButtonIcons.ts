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
import type { ContactButtonIconComponent } from '@/src/types/contactButton'
import type { ContactIconName } from '@/src/types/portfolio'

export const contactButtonIconMap: Record<
    ContactIconName,
    ContactButtonIconComponent
> = {
    location: FaLocationDot,
    phone: FaPhone,
    email: FaEnvelope,
    linkedin: FaLinkedin,
    github: FaGithub,
    availability: FaCheckDouble,
    military: FaShieldHalved,
}
