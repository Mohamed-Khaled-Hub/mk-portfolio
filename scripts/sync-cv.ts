// Core
import path from 'node:path'
import prettier from 'prettier'
import { z } from 'zod'
import fs from 'node:fs/promises'
import { extractText } from 'unpdf'
import { GoogleGenAI } from '@google/genai'
// Cv
import { cvSchema } from '@/src/data/cv.schema'

const PDF_PATH = path.resolve('public/Mohamed_Khaled_CV.pdf')
const OUT_PATH = path.resolve('src/data/cv.json')

async function main() {
    const apiKey = process.env.GEMINI_API_KEY
    if (!apiKey) {
        throw new Error('Missing GEMINI_API_KEY environment variable.')
    }

    const pdfBytes = await fs.readFile(PDF_PATH)
    const { text } = await extractText(new Uint8Array(pdfBytes))
    const cvText = text.join('\n').trim()

    if (!cvText) {
        throw new Error('No extractable text found in PDF.')
    }

    const ai = new GoogleGenAI({ apiKey })

    const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash-lite',
        contents: [
            'Extract every section and detail from the CV text below into the requested JSON schema.',
            'Rules:',
            '- Keep skills dynamic: map each skill category heading in the CV (e.g., "Programming Languages", "Front-End", "Back-End", "Databases", "Security", "Testing and Tools", "AI") to its array of items, and put "Spoken Languages" into spokenLanguages.',
            '- Normalize broken date ranges into "Month YYYY - Month YYYY" (e.g., "October 2026 - December 2026", "May 2025 - July 2025").',
            '- Preserve exact metrics, URLs, and bullet wording without fabricating facts.',
            '- Omit the portfolio URL from contact; keep only LinkedIn and GitHub URLs.',
            'CV TEXT:\n' + cvText,
        ].join('\n\n'),
        config: {
            responseMimeType: 'application/json',
            responseJsonSchema: z.toJSONSchema(cvSchema),
        },
    })

    if (!response.text) {
        throw new Error('Gemini returned an empty response.')
    }

    const cleanJson = response.text
        .replace(/^```json\s*/i, '')
        .replace(/\s*```$/i, '')
        .trim()

    const parsed = cvSchema.parse(JSON.parse(cleanJson))
    const rawJson = JSON.stringify(parsed, null, 4) + '\n'

    const prettierConfig = (await prettier.resolveConfig(OUT_PATH)) ?? {}
    const formatted = await prettier.format(rawJson, {
        ...prettierConfig,
        filepath: OUT_PATH,
    })

    await fs.mkdir(path.dirname(OUT_PATH), { recursive: true })
    await fs.writeFile(OUT_PATH, formatted, 'utf8')

    console.log(`Updated ${path.relative(process.cwd(), OUT_PATH)}`)
}

main().catch((err) => {
    console.error(err)
    process.exitCode = 1
})
