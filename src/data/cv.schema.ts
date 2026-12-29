import { z } from 'zod'

export const experienceEntrySchema = z.object({
    role: z.string(),
    company: z.string(),
    location: z.string(),
    period: z.string(),
    bullets: z.array(z.string()),
})

export const projectEntrySchema = z.object({
    name: z.string(),
    description: z.string(),
    bullets: z.array(z.string()),
})

export const educationEntrySchema = z.object({
    degree: z.string(),
    institution: z.string(),
    location: z.string(),
    cgpa: z.string().optional(),
    faculty: z.string().optional(),
    period: z.string(),
})

export const cvSchema = z.object({
    name: z.string(),
    title: z.string(),
    contact: z.object({
        location: z.string(),
        phone: z.string(),
        email: z.string().email(),
        linkedin: z.string().url().optional(),
        github: z.string().url().optional(),
        portfolio: z.string().url().optional(),
    }),
    availability: z.string().optional(),
    militaryStatus: z.string().optional(),
    summary: z.string(),
    education: z.array(educationEntrySchema),
    experience: z.array(experienceEntrySchema),
    projects: z.array(projectEntrySchema),
    skills: z.record(z.string(), z.array(z.string())),
    spokenLanguages: z.array(
        z.object({
            language: z.string(),
            proficiency: z.string(),
        })
    ),
})

export type CvData = z.infer<typeof cvSchema>
