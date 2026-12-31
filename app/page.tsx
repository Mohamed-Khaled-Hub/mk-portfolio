// Types
import type { ContactItem } from '@/src/types/portfolio'
// Lib
import { homePageCv } from '@/src/lib/homePageCv'
import { homePageSections } from '@/src/lib/homePageSections'
import { getHomePageCurrentYear } from '@/src/lib/getHomePageCurrentYear'
// Components
import { Reveal } from '@/src/components/motion/Reveal'
import { SplitText } from '@/src/components/motion/SplitText'
import { SkillChip } from '@/src/components/ui/SkillChip'
import { SectionNav } from '@/src/components/ui/SectionNav'
import { ContactButton } from '@/src/components/ui/ContactButton'
import { ExperienceTimeline } from '@/src/components/ui/ExperienceTimeline'
import { AmbientBackground } from '@/src/components/motion/AmbientBackground'
// Style
import '@/src/styles/app/page.css'

export default async function Home() {
    const currentYear = await getHomePageCurrentYear()
    const contacts: ContactItem[] = [
        {
            label: 'Location',
            value: homePageCv.contact.location,
            kind: 'text',
            icon: 'location',
        },
        {
            label: 'Phone',
            value: homePageCv.contact.phone,
            kind: 'phone',
            icon: 'phone',
        },
        {
            label: 'Email',
            value: homePageCv.contact.email,
            kind: 'email',
            icon: 'email',
        },
        ...(homePageCv.contact.linkedin
            ? [
                  {
                      label: 'LinkedIn',
                      value: homePageCv.contact.linkedin,
                      kind: 'url' as const,
                      icon: 'linkedin' as const,
                  },
              ]
            : []),
        ...(homePageCv.contact.github
            ? [
                  {
                      label: 'GitHub',
                      value: homePageCv.contact.github,
                      kind: 'url' as const,
                      icon: 'github' as const,
                  },
              ]
            : []),
        ...(homePageCv.availability
            ? [
                  {
                      label: 'Availability',
                      value: homePageCv.availability,
                      kind: 'text' as const,
                      icon: 'availability' as const,
                  },
              ]
            : []),
        ...(homePageCv.militaryStatus
            ? [
                  {
                      label: 'Military Status',
                      value: homePageCv.militaryStatus,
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
            <SectionNav
                sections={homePageSections}
                cvPdfHref='/Mohamed_Khaled_CV.pdf'
            />

            <main className='cv-page'>
                <section id='home' className='hero-section'>
                    <SplitText
                        text={homePageCv.name}
                        as='h1'
                        className='hero-name font-name'
                    />
                    <Reveal y={20} delay={0.06}>
                        <p className='hero-title'>{homePageCv.title}</p>
                    </Reveal>
                    <Reveal y={20} delay={0.12}>
                        <p className='hero-summary'>{homePageCv.summary}</p>
                    </Reveal>
                    <Reveal y={18} delay={0.18}>
                        <div className='hero-actions'>
                            <a
                                className='hero-primary-cta'
                                href='/Mohamed_Khaled_CV.pdf'
                                download
                            >
                                Download CV
                            </a>
                        </div>
                    </Reveal>
                    <Reveal y={18} delay={0.24}>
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
                    </Reveal>
                </section>

                <Reveal>
                    <section id='summary' className='cv-section'>
                        <p className='section-kicker'>About</p>
                        <h2 className='cv-section-title'>Summary</h2>
                        <p className='cv-summary'>{homePageCv.summary}</p>
                    </section>
                </Reveal>

                <section id='experience' className='cv-section'>
                    <Reveal>
                        <p className='section-kicker'>Career</p>
                        <h2 className='cv-section-title'>Experience</h2>
                    </Reveal>
                    <ExperienceTimeline items={homePageCv.experience} />
                </section>

                <Reveal>
                    <section id='projects' className='cv-section'>
                        <p className='section-kicker'>Selected work</p>
                        <h2 className='cv-section-title'>Projects</h2>
                        {homePageCv.projects.map((project, index) => (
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
                    <section id='skills' className='cv-section'>
                        <p className='section-kicker'>Toolkit</p>
                        <h2 className='cv-section-title'>Skills</h2>
                        <div className='cv-skills-grid'>
                            {Object.entries(homePageCv.skills).map(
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
                                                    <li key={skill}>
                                                        <SkillChip
                                                            label={skill}
                                                        />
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
                    <section id='education' className='cv-section'>
                        <p className='section-kicker'>Background</p>
                        <h2 className='cv-section-title'>Education</h2>
                        {homePageCv.education.map((item, index) => (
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
                        <p className='section-kicker'>Communication</p>
                        <h2 className='cv-section-title'>Spoken Languages</h2>
                        <ul className='cv-lang-list'>
                            {homePageCv.spokenLanguages.map((lang) => (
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
                    © {currentYear} {homePageCv.name}. All rights reserved.
                </p>
            </footer>
        </>
    )
}
