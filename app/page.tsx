// Cv
import cvJson from '@/src/data/cv.json'
import { cvSchema } from '@/src/data/cv.schema'
// Types
import type { Cv } from '@/src/types/cv'
import type { ContactItem } from '@/src/types/portfolio'
// Style
import '@/src/styles/app/page.css'

const cv: Cv = cvSchema.parse(cvJson)

export default function Home() {
    const contacts: ContactItem[] = [
        { label: 'Location', value: cv.contact.location, kind: 'text' },
        { label: 'Phone', value: cv.contact.phone, kind: 'phone' },
        { label: 'Email', value: cv.contact.email, kind: 'email' },
        cv.contact.linkedin
            ? { label: 'LinkedIn', value: cv.contact.linkedin, kind: 'url' }
            : null,
        cv.contact.github
            ? { label: 'GitHub', value: cv.contact.github, kind: 'url' }
            : null,
        cv.availability
            ? { label: 'Availability', value: cv.availability, kind: 'text' }
            : null,
        cv.militaryStatus
            ? {
                  label: 'Military Status',
                  value: cv.militaryStatus,
                  kind: 'text',
              }
            : null,
    ].filter((item): item is ContactItem => item !== null)

    return (
        <main className='cv-page'>
            <header className='cv-header'>
                <h1 className='cv-name'>{cv.name}</h1>
                <p className='cv-title'>{cv.title}</p>
                <ul className='cv-contact-list'>
                    {contacts.map((item) => (
                        <li key={item.label} className='cv-contact-item'>
                            <span className='cv-contact-label'>
                                {item.label}:
                            </span>
                            {item.kind === 'email' && (
                                <a
                                    href={`mailto:${item.value}`}
                                    className='underline'
                                >
                                    {item.value}
                                </a>
                            )}
                            {item.kind === 'phone' && (
                                <a
                                    href={`tel:${item.value.replace(/[^+\d]/g, '')}`}
                                    className='underline'
                                >
                                    {item.value}
                                </a>
                            )}
                            {item.kind === 'url' && (
                                <a
                                    href={item.value}
                                    target='_blank'
                                    rel='noopener noreferrer'
                                    className='underline'
                                >
                                    {item.value}
                                </a>
                            )}
                            {item.kind === 'text' && <span>{item.value}</span>}
                        </li>
                    ))}
                </ul>
            </header>

            <section className='cv-section'>
                <h2 className='cv-section-title'>Summary</h2>
                <p className='text-sm leading-relaxed text-neutral-700 dark:text-neutral-300'>
                    {cv.summary}
                </p>
            </section>

            <section className='cv-section'>
                <h2 className='cv-section-title'>Education</h2>
                {cv.education.map((item) => (
                    <article
                        key={`${item.institution}-${item.period}`}
                        className='cv-entry'
                    >
                        <div className='cv-entry-header'>
                            <h3 className='cv-entry-title'>{item.degree}</h3>
                            <span className='cv-entry-meta'>{item.period}</span>
                        </div>
                        <p className='cv-entry-meta'>
                            {item.institution} — {item.location}
                        </p>
                        {item.faculty && (
                            <p className='cv-entry-meta'>{item.faculty}</p>
                        )}
                        {item.cgpa && (
                            <p className='cv-entry-meta'>CGPA: {item.cgpa}</p>
                        )}
                    </article>
                ))}
            </section>

            <section className='cv-section'>
                <h2 className='cv-section-title'>Experience</h2>
                {cv.experience.map((item) => (
                    <article
                        key={`${item.company}-${item.role}-${item.period}`}
                        className='cv-entry'
                    >
                        <div className='cv-entry-header'>
                            <h3 className='cv-entry-title'>
                                {item.role} — {item.company}
                            </h3>
                            <span className='cv-entry-meta'>{item.period}</span>
                        </div>
                        <p className='cv-entry-meta'>{item.location}</p>
                        <ul className='cv-bullet-list'>
                            {item.bullets.map((bullet) => (
                                <li key={bullet}>{bullet}</li>
                            ))}
                        </ul>
                    </article>
                ))}
            </section>

            <section className='cv-section'>
                <h2 className='cv-section-title'>Projects</h2>
                {cv.projects.map((project) => (
                    <article key={project.name} className='cv-entry'>
                        <h3 className='cv-entry-title'>{project.name}</h3>
                        <p className='cv-entry-meta'>{project.description}</p>
                        <ul className='cv-bullet-list'>
                            {project.bullets.map((bullet) => (
                                <li key={bullet}>{bullet}</li>
                            ))}
                        </ul>
                    </article>
                ))}
            </section>

            <section className='cv-section'>
                <h2 className='cv-section-title'>Skills</h2>
                <div className='cv-skills-grid'>
                    {Object.entries(cv.skills).map(([category, items]) => (
                        <div key={category} className='cv-skill-row'>
                            <h3 className='cv-skill-category'>{category}</h3>
                            <ul className='cv-skill-tags'>
                                {items.map((skill) => (
                                    <li key={skill} className='cv-skill-tag'>
                                        {skill}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </section>

            <section className='cv-section'>
                <h2 className='cv-section-title'>Spoken Languages</h2>
                <ul className='cv-lang-list'>
                    {cv.spokenLanguages.map((lang) => (
                        <li key={lang.language}>
                            <span className='font-medium'>{lang.language}</span>{' '}
                            <span className='cv-entry-meta'>
                                ({lang.proficiency})
                            </span>
                        </li>
                    ))}
                </ul>
            </section>
        </main>
    )
}
