import { content } from '@/data/content'
import { FadeIn } from '@/components/FadeIn'
import { ProjectCard } from '@/components/ProjectCard'
import { Section } from '@/components/Section'

export function Work() {
  const { work } = content

  return (
    <Section id="work" ariaLabelledBy="work-heading">
      <FadeIn>
        <p className="text-sm text-muted">{work.eyebrow}</p>
        <h2
          id="work-heading"
          className="mt-4 max-w-2xl font-serif text-3xl tracking-tight text-foreground sm:text-4xl"
        >
          {work.heading}
        </h2>
      </FadeIn>

      <ul className="mt-14 grid gap-6 sm:grid-cols-2">
        {work.projects.map((project, index) => (
          <li key={project.id}>
            <FadeIn delay={index * 0.08}>
              <ProjectCard project={project} />
            </FadeIn>
          </li>
        ))}
      </ul>
    </Section>
  )
}
