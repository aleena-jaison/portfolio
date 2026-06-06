export type ProjectStatus = 'ongoing' | 'shipped' | 'paused'

export interface Project {
  id: string
  name: string
  status: ProjectStatus
  description: string
  tags: string[]
  href?: string
}

export interface CommunityItem {
  id: string
  organization: string
  role: string
  description: string
}

export interface ResearchNote {
  id: string
  title: string
  body: string
}

export interface NavLink {
  href: string
  label: string
}

export const content = {
  site: {
    name: 'Aleena Jaison',
    title: 'Aleena Jaison — Builder of human-centered systems',
    description:
      'Engineering student, IEDC and IEEE WIE leader, and builder of assistive-tech and socially impactful products.',
    url: 'https://aleenajaison.vercel.app',
  },

  nav: [
    { href: '#work', label: 'Work' },
    { href: '#about', label: 'About' },
    { href: '#community', label: 'Community' },
    { href: '#notes', label: 'Notes' },
    { href: '#contact', label: 'Contact' },
  ] satisfies NavLink[],

  hero: {
    label: 'Engineering student & community builder',
    heading: "I'm Aleena Jaison.",
    tagline: 'I build technology that solves human problems.',
    subCopy:
      'I care about who a product reaches and what changes for them — not just whether the code compiles. Most of my work starts with a conversation, a sketch, or someone telling me what isn’t working.',
    ctaPrimary: { label: 'See my work', href: '#work' },
    ctaSecondary: { label: 'Read my notes', href: '#notes' },
  },

  work: {
    eyebrow: 'Selected work',
    heading: 'Projects that started with a real need.',
    projects: [
      {
        id: 'hearing-impairment',
        name: 'Hearing Impairment Project',
        status: 'ongoing',
        description:
          'Tools that help people with hearing differences navigate spaces that weren’t designed for them.',
        tags: ['assistive tech', 'accessibility', 'hardware'],
      },
      {
        id: 'adconnect',
        name: 'AdConnect',
        status: 'shipped',
        description:
          'A platform connecting communities to resources they actually need — built with the people who use it.',
        tags: ['community', 'social impact', 'web app'],
      },
      {
        id: 'mochi',
        name: 'Mochi',
        status: 'ongoing',
        description:
          'A gentle companion for moments when you need something soft, not another productivity dashboard.',
        tags: ['emotional design', 'wellbeing', 'mobile'],
      },
      {
        id: 'chrome-extension',
        name: 'Chrome Extension',
        status: 'shipped',
        description:
          'A small browser tool that removes friction from a daily workflow students kept complaining about.',
        tags: ['productivity', 'chrome extension', 'utility'],
      },
    ] satisfies Project[],
  },

  about: {
    eyebrow: 'About',
    heading: 'I build at the intersection of engineering and empathy.',
    paragraphs: [
      "I'm an engineering student who spends as much time in community spaces as in the lab. Leading IEDC and IEEE WIE taught me that the best ideas don't come from working alone — they come from listening.",
      "My projects tend toward assistive tech and social impact because that's where I feel the gap between 'technically possible' and 'actually helpful' is widest. I'm not interested in building for a portfolio. I'm interested in building for someone.",
      "When I'm not prototyping, I'm probably mentoring a junior team, sketching an interface on paper, or asking why we default to solutions that exclude people.",
    ],
  },

  community: {
    eyebrow: 'Community',
    heading: 'Leadership is part of how I build.',
    intro:
      'The communities I lead shape how I think about products — who gets a seat at the table, and who the table was never built for.',
    items: [
      {
        id: 'iedc',
        organization: 'IEDC',
        role: 'Leader',
        description:
          'Fostering entrepreneurship on campus — helping students turn rough ideas into ventures that solve local problems.',
      },
      {
        id: 'ieee-wie',
        organization: 'IEEE WIE',
        role: 'Leader',
        description:
          'Building spaces where women in engineering mentor, collaborate, and advocate for more inclusive technical culture.',
      },
      {
        id: 'mentorship',
        organization: 'Peer mentorship',
        role: 'Mentor',
        description:
          'Guiding younger students through their first builds — not just the code, but the confidence to ship something imperfect.',
      },
    ] satisfies CommunityItem[],
  },

  researchNotes: {
    eyebrow: 'Research notes',
    heading: 'A living notebook — not a blog.',
    intro: 'Updated manually. Honest snapshots of where my head is right now.',
    notes: [
      {
        id: 'learning',
        title: "What I'm learning right now",
        body: 'How to design assistive interfaces that work in noisy, real-world environments — not just controlled demos. Reading about haptic feedback patterns and interviewing users who navigate sound differently than I do.',
      },
      {
        id: 'questioning',
        title: "What I'm questioning",
        body: "Whether 'accessible' features bolted on at the end are worse than no feature at all. I'm sitting with the tension between shipping fast for impact and shipping right for dignity.",
      },
      {
        id: 'building-next',
        title: "What I'm building next",
        body: 'Expanding the hearing impairment project with field testing and a simpler onboarding flow. Also exploring how Mochi can support emotional check-ins without becoming another app people feel guilty about not opening.',
      },
    ] satisfies ResearchNote[],
  },

  contact: {
    eyebrow: 'Contact',
    heading: "Let's build something that matters.",
    body: "If you're working on assistive tech, community tools, or anything that puts people before features — I'd love to hear from you.",
    email: 'hello@aleenajaison.com',
    social: {
      linkedin: 'https://linkedin.com',
      github: 'https://github.com',
      email: 'mailto:hello@aleenajaison.com',
    },
  },
} as const
