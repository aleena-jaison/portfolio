import { content } from '@/data/content'
import { CommunityCard } from '@/components/CommunityCard'
import { FadeIn } from '@/components/FadeIn'
import { Section } from '@/components/Section'

export function Community() {
  const { community } = content

  return (
    <Section id="community" ariaLabelledBy="community-heading">
      <FadeIn>
        <p className="text-sm text-muted">{community.eyebrow}</p>
        <h2
          id="community-heading"
          className="mt-4 max-w-2xl font-serif text-3xl tracking-tight text-foreground sm:text-4xl"
        >
          {community.heading}
        </h2>
        <p className="mt-6 max-w-2xl text-muted">{community.intro}</p>
      </FadeIn>

      <ul className="mt-14 grid gap-6 md:grid-cols-3">
        {community.items.map((item, index) => (
          <li key={item.id}>
            <FadeIn delay={index * 0.08}>
              <CommunityCard item={item} />
            </FadeIn>
          </li>
        ))}
      </ul>
    </Section>
  )
}
