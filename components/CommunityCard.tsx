import type { CommunityItem } from '@/data/content'

interface CommunityCardProps {
  item: CommunityItem
}

export function CommunityCard({ item }: CommunityCardProps) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-border bg-surface p-6 transition-colors duration-300 hover:border-teal">
      <span className="inline-flex w-fit rounded-full border border-teal/30 bg-teal/10 px-3 py-1 text-sm font-medium text-teal">
        {item.role}
      </span>
      <h3 className="mt-5 font-serif text-2xl text-foreground">{item.organization}</h3>
      <p className="mt-3 flex-1 text-muted">{item.description}</p>
    </article>
  )
}
