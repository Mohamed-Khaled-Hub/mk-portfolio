// Core
import type { z } from 'zod'
// Cv
import type { cvSchema } from '@/src/data/cv.schema'

export type Cv = z.infer<typeof cvSchema>
