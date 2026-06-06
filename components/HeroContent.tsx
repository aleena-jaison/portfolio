'use client'

import { StaggerChildren, StaggerItem } from '@/components/StaggerChildren'

interface HeroContentProps {
  hero: {
    label: string
    heading: string
    tagline: string
    subCopy: string
    ctaPrimary: { label: string; href: string }
    ctaSecondary: { label: string; href: string }
  }
}

export function HeroContent({ hero }: HeroContentProps) {
  return (
    <StaggerChildren className="lg:col-span-3" staggerDelay={0.1}>
      <StaggerItem>
        <p className="text-sm text-muted">{hero.label}</p>
      </StaggerItem>

      <StaggerItem>
        <h1
          id="hero-heading"
          className="mt-5 font-serif text-5xl leading-[1.08] tracking-tight text-foreground sm:text-6xl lg:text-7xl"
        >
          {hero.heading}
        </h1>
      </StaggerItem>

      <StaggerItem>
        <p className="mt-6 max-w-lg text-lg text-foreground sm:text-xl">
          {hero.tagline}
        </p>
      </StaggerItem>

      <StaggerItem>
        <p className="mt-5 max-w-lg text-muted">{hero.subCopy}</p>
      </StaggerItem>

      <StaggerItem>
        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href={hero.ctaPrimary.href}
            className="rounded-full bg-terracotta px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-terracotta/90"
          >
            {hero.ctaPrimary.label}
          </a>
          <a
            href={hero.ctaSecondary.href}
            className="rounded-full border border-foreground/25 px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-terracotta hover:text-terracotta"
          >
            {hero.ctaSecondary.label}
          </a>
        </div>
      </StaggerItem>
    </StaggerChildren>
  )
}
