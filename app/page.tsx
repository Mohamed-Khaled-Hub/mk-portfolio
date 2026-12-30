// Core
import { cacheLife } from 'next/cache'
// Cv
import cvJson from '@/src/data/cv.json'
import { cvSchema } from '@/src/data/cv.schema'
// Types
import type { Cv } from '@/src/types/cv'
import type { ContactItem } from '@/src/types/portfolio'
// Components
import { Reveal } from '@/src/components/motion/Reveal'
import { ContactButton } from '@/src/components/ui/ContactButton'
import { AmbientBackground } from '@/src/components/motion/AmbientBackground'
// Style
import '@/src/styles/app/page.css'

const cv: Cv = cvSchema.parse(cvJson)

async function getCurrentYear() {
    'use cache'
    cacheLife('days')
    return new Date().getFullYear()
}

export default async function Home() {
    const currentYear = await getCurrentYear()
    const contacts: ContactItem[] = [
        {
            label: 'Location',
            value: cv.contact.location,
            kind: 'text',
            icon: 'location',
        },
        {
            label: 'Phone',
            value: cv.contact.phone,
            kind: 'phone',
            icon: 'phone',
        },
        {
            label: 'Email',
            value: cv.contact.email,
            kind: 'email',
            icon: 'email',
        },
        ...(cv.contact.linkedin
            ? [
                  {
                      label: 'LinkedIn',
                      value: cv.contact.linkedin,
                      kind: 'url' as const,
                      icon: 'linkedin' as const,
                  },
              ]
            : []),
        ...(cv.contact.github
            ? [
                  {
                      label: 'GitHub',
                      value: cv.contact.github,
                      kind: 'url' as const,
                      icon: 'github' as const,
                  },
              ]
            : []),
        ...(cv.availability
            ? [
                  {
                      label: 'Availability',
                      value: cv.availability,
                      kind: 'text' as const,
                      icon: 'availability' as const,
                  },
              ]
            : []),
        ...(cv.militaryStatus
            ? [
                  {
                      label: 'Military Status',
                      value: cv.militaryStatus,
                      kind: 'text' as const,
                      icon: 'military' as const,
                  },
              ]
            : []),
    ]

    const footerLinks = contacts.filter((item) => item.kind !== 'text')

    return (
        <>
            <AmbientBackground />

            <main className='cv-page'>
                <Reveal y={12}>
                    <header className='cv-header'>
                        <h1 className='cv-name'>{cv.name}</h1>
                        <p className='cv-title'>{cv.title}</p>
                        <ul className='cv-contact-list'>
                            {contacts.map((item) => (
                                <li
                                    key={item.label}
                                    className='cv-contact-item'
                                >
                                    <ContactButton item={item} />
                                </li>
                            ))}
                        </ul>
                    </header>
                </Reveal>

                <Reveal>
                    <section className='cv-section'>
                        <h2 className='cv-section-title'>Summary</h2>
                        <p className='cv-summary'>{cv.summary}</p>
                    </section>
                </Reveal>

                <Reveal>
                    <section className='cv-section'>
                        <h2 className='cv-section-title'>Education</h2>
                        {cv.education.map((item, index) => (
                            <Reveal
                                key={`${item.institution}-${item.period}`}
                                delay={Math.min(index * 0.05, 0.25)}
                                y={14}
                            >
                                <article className='cv-entry'>
                                    <div className='cv-entry-header'>
                                        <h3 className='cv-entry-title'>
                                            {item.degree}
                                        </h3>
                                        <span className='cv-entry-meta'>
                                            {item.period}
                                        </span>
                                    </div>
                                    <p className='cv-entry-meta'>
                                        {item.institution} — {item.location}
                                    </p>
                                    {item.faculty && (
                                        <p className='cv-entry-meta'>
                                            {item.faculty}
                                        </p>
                                    )}
                                    {item.cgpa && (
                                        <p className='cv-entry-meta'>
                                            CGPA: {item.cgpa}
                                        </p>
                                    )}
                                </article>
                            </Reveal>
                        ))}
                    </section>
                </Reveal>

                <Reveal>
                    <section className='cv-section'>
                        <h2 className='cv-section-title'>Experience</h2>
                        {cv.experience.map((item, index) => (
                            <Reveal
                                key={`${item.company}-${item.role}-${item.period}`}
                                delay={Math.min(index * 0.05, 0.25)}
                                y={14}
                            >
                                <article className='cv-entry'>
                                    <div className='cv-entry-header'>
                                        <h3 className='cv-entry-title'>
                                            {item.role} — {item.company}
                                        </h3>
                                        <span className='cv-entry-meta'>
                                            {item.period}
                                        </span>
                                    </div>
                                    <p className='cv-entry-meta'>
                                        {item.location}
                                    </p>
                                    <ul className='cv-bullet-list'>
                                        {item.bullets.map((bullet) => (
                                            <li key={bullet}>{bullet}</li>
                                        ))}
                                    </ul>
                                </article>
                            </Reveal>
                        ))}
                    </section>
                </Reveal>

                <Reveal>
                    <section className='cv-section'>
                        <h2 className='cv-section-title'>Projects</h2>
                        {cv.projects.map((project, index) => (
                            <Reveal
                                key={project.name}
                                delay={Math.min(index * 0.05, 0.25)}
                                y={14}
                            >
                                <article className='cv-entry'>
                                    <h3 className='cv-entry-title'>
                                        {project.name}
                                    </h3>
                                    <p className='cv-entry-meta'>
                                        {project.description}
                                    </p>
                                    <ul className='cv-bullet-list'>
                                        {project.bullets.map((bullet) => (
                                            <li key={bullet}>{bullet}</li>
                                        ))}
                                    </ul>
                                </article>
                            </Reveal>
                        ))}
                    </section>
                </Reveal>

                <Reveal>
                    <section className='cv-section'>
                        <h2 className='cv-section-title'>Skills</h2>
                        <div className='cv-skills-grid'>
                            {Object.entries(cv.skills).map(
                                ([category, items], index) => (
                                    <Reveal
                                        key={category}
                                        delay={Math.min(index * 0.05, 0.25)}
                                        y={14}
                                    >
                                        <div className='cv-skill-row'>
                                            <h3 className='cv-skill-category'>
                                                {category}
                                            </h3>
                                            <ul className='cv-skill-tags'>
                                                {items.map((skill) => (
                                                    <li
                                                        key={skill}
                                                        className='cv-skill-tag'
                                                    >
                                                        {skill}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </Reveal>
                                )
                            )}
                        </div>
                    </section>
                </Reveal>

                <Reveal>
                    <section className='cv-section'>
                        <h2 className='cv-section-title'>Spoken Languages</h2>
                        <ul className='cv-lang-list'>
                            {cv.spokenLanguages.map((lang) => (
                                <li key={lang.language}>
                                    <span className='font-medium'>
                                        {lang.language}
                                    </span>{' '}
                                    <span className='cv-entry-meta'>
                                        ({lang.proficiency})
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </section>
                </Reveal>
            </main>

            <footer className='cv-footer'>
                <ul className='cv-footer-links'>
                    {footerLinks.map((item) => (
                        <li key={item.label}>
                            <ContactButton item={item} />
                        </li>
                    ))}
                </ul>
                <p className='cv-footer-copy'>
                    © {currentYear} {cv.name}. All rights reserved.
                </p>
            </footer>
        </>
    )
}
