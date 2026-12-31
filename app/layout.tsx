// Core
import type { Metadata } from 'next'
import cv from '@/src/data/cv.json'
// Fonts
import { contentFont, nameFont } from '@/src/fonts'
// Style
import '@/src/styles/globals.css'

const shortName = cv.name.split(/\s+/).slice(0, 2).join(' ')

export const metadata: Metadata = {
    title: `${shortName} - ${cv.title}`,
    description: cv.summary,
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
    return (
        <html
            lang='en'
            className={`${contentFont.variable} ${nameFont.variable}`}
        >
            <body className='font-content'>{children}</body>
        </html>
    )
}
