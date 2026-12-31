// Icons
import type { IconType } from 'react-icons'
import * as SiIcons from 'react-icons/si'

const normalizeSkillChipIconName = (value: string) =>
    value
        .toLowerCase()
        .replace(/[^a-z0-9]/g, '')
        .replace(/dotjs$/, '')
        .replace(/js$/, '')
        .replace(/\d+$/, '')

const skillChipIconMap: Record<string, IconType> = {}

for (const [name, icon] of Object.entries(SiIcons)) {
    const key = normalizeSkillChipIconName(name.replace(/^Si/, ''))
    if (key && !skillChipIconMap[key]) {
        skillChipIconMap[key] = icon
    }
}

export function renderSkillChipIcon(label: string) {
    const candidates = [label, label.split(/[\s(/,-]/)[0]]

    for (const candidate of candidates) {
        const Icon = skillChipIconMap[normalizeSkillChipIconName(candidate)]
        if (Icon) {
            return <Icon className='skill-chip-icon' aria-hidden='true' />
        }
    }

    return null
}
