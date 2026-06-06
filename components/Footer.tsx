import { content } from '@/data/content'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border py-8">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="text-sm text-muted">
          © {year} {content.site.name}
        </p>
      </div>
    </footer>
  )
}
