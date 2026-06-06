import { content } from '@/data/content'
import { HeroAvatar } from '@/components/HeroAvatar'
import { HeroContent } from '@/components/HeroContent'

export function Hero() {
  const { hero } = content

  return (
    <section
      className="py-20 md:py-28 lg:min-h-[85svh] lg:py-32"
      aria-labelledby="hero-heading"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-5 lg:gap-12">
        <HeroContent hero={hero} />
        <div className="lg:col-span-2">
          <HeroAvatar />
        </div>
      </div>
    </section>
  )
}
