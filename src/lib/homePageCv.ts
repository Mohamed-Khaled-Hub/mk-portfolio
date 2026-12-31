// Cv
import cvJson from '@/src/data/cv.json'
import { cvSchema } from '@/src/data/cv.schema'
// Types
import type { Cv } from '@/src/types/cv'

export const homePageCv: Cv = cvSchema.parse(cvJson)
