import { content } from '@/data/content'
import { FadeIn } from '@/components/FadeIn'
import { ResearchNoteCard } from '@/components/ResearchNoteCard'
import { Section } from '@/components/Section'

export function ResearchNotes() {
  const { researchNotes } = content

  return (
    <Section id="notes" ariaLabelledBy="notes-heading">
      <div className="rounded-xl border border-dashed border-border bg-surface/40 p-8 md:p-12">
        <FadeIn>
          <p className="text-sm text-muted">{researchNotes.eyebrow}</p>
          <h2
            id="notes-heading"
            className="mt-4 max-w-2xl font-serif text-3xl tracking-tight text-foreground sm:text-4xl"
          >
            {researchNotes.heading}
          </h2>
          <p className="mt-5 max-w-xl text-sm text-muted">{researchNotes.intro}</p>
        </FadeIn>

        <ul className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {researchNotes.notes.map((note, index) => (
            <li key={note.id}>
              <FadeIn delay={index * 0.08}>
                <ResearchNoteCard note={note} />
              </FadeIn>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
