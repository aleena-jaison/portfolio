import type { ResearchNote } from '@/data/content'

interface ResearchNoteCardProps {
  note: ResearchNote
}

export function ResearchNoteCard({ note }: ResearchNoteCardProps) {
  return (
    <article className="flex h-full flex-col border-t-2 border-terracotta/40 pt-5">
      <h3 className="font-serif text-xl text-foreground">{note.title}</h3>
      <p className="mt-4 flex-1 text-muted">{note.body}</p>
    </article>
  )
}
