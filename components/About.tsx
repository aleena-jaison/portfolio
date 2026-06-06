import { content } from '@/data/content'
import { FadeIn } from '@/components/FadeIn'
import { Section } from '@/components/Section'

export function About() {
  const { about } = content

  return (
    <Section id="about" ariaLabelledBy="about-heading">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <FadeIn>
          <p className="text-sm text-muted">{about.eyebrow}</p>
          <h2
            id="about-heading"
            className="mt-4 font-serif text-3xl tracking-tight text-foreground sm:text-4xl"
          >
            {about.heading}
          </h2>
        </FadeIn>

        <div className="space-y-6">
          {about.paragraphs.map((paragraph, index) => (
            <FadeIn key={`about-p-${index}`} delay={index * 0.08}>
              <p className="text-muted">{paragraph}</p>
            </FadeIn>
          ))}
        </div>
      </div>
    </Section>
  )
}
