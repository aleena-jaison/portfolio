import type { ProjectStatus } from '@/data/content'

const badgeStyles: Record<ProjectStatus, string> = {
  ongoing: 'border-teal/30 bg-teal/10 text-teal',
  shipped: 'border-terracotta/30 bg-terracotta/10 text-terracotta',
  paused: 'border-muted/30 bg-muted/10 text-muted',
}

interface StatusBadgeProps {
  status: ProjectStatus
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex rounded-full border px-3 py-1 text-sm font-medium ${badgeStyles[status]}`}
    >
      {status}
    </span>
  )
}
