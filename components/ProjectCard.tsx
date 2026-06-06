import type { Project } from '@/data/content'
import { StatusBadge } from '@/components/StatusBadge'

interface ProjectCardProps {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  const CardWrapper = project.href ? 'a' : 'article'
  const linkProps = project.href
    ? { href: project.href, target: '_blank' as const, rel: 'noreferrer' }
    : {}

  return (
    <CardWrapper
      {...linkProps}
      className="group flex h-full flex-col rounded-xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-terracotta"
    >
      <StatusBadge status={project.status} />
      <h3 className="mt-5 font-serif text-2xl text-foreground">{project.name}</h3>
      <p className="mt-3 flex-1 text-muted">{project.description}</p>
      <ul className="mt-6 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full border border-border px-3 py-1 text-sm text-muted"
          >
            {tag}
          </li>
        ))}
      </ul>
    </CardWrapper>
  )
}
