// Types
import type { SkillChipProps } from '@/src/types/props'
// Lib
import { renderSkillChipIcon } from '@/src/lib/skillChipIcons'
// Style
import '@/src/styles/components/ui/SkillChip.css'

export function SkillChip({ label }: SkillChipProps) {
    return (
        <span className='skill-chip'>
            {renderSkillChipIcon(label)}
            <span>{label}</span>
        </span>
    )
}
