import { content } from '@/data/content'
import { FadeIn } from '@/components/FadeIn'
import { Section } from '@/components/Section'

const socialLinks = [
  { label: 'LinkedIn', href: content.contact.social.linkedin },
  { label: 'GitHub', href: content.contact.social.github },
  { label: 'Email', href: content.contact.social.email },
] as const

export function Contact() {
  const { contact } = content

  return (
    <Section id="contact" ariaLabelledBy="contact-heading">
      <FadeIn>
        <div className="max-w-2xl">
          <p className="text-sm text-muted">{contact.eyebrow}</p>
          <h2
            id="contact-heading"
            className="mt-4 font-serif text-3xl tracking-tight text-foreground sm:text-4xl"
          >
            {contact.heading}
          </h2>
          <p className="mt-6 text-muted">{contact.body}</p>

          <a
            href={`mailto:${contact.email}`}
            className="mt-10 inline-block font-serif text-2xl text-foreground underline decoration-terracotta decoration-2 underline-offset-4 transition-colors hover:text-terracotta sm:text-3xl"
          >
            {contact.email}
          </a>

          <ul className="mt-10 flex flex-wrap gap-6">
            {socialLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={link.label === 'Email' ? undefined : '_blank'}
                  rel={link.label === 'Email' ? undefined : 'noreferrer'}
                  className="text-sm text-muted transition-colors hover:text-terracotta"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </FadeIn>
    </Section>
  )
}
