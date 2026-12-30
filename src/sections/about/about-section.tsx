import { DemoNotice } from '@/components/shared/demo-notice'
import { ResponsiveImage } from '@/components/shared/responsive-image'
import { Section } from '@/components/shared/section'
import { TeamMemberCard } from '@/sections/about/team-member-card'
import type { AboutContent } from '@/types/content'

type AboutSectionProps = {
  about: AboutContent
}

export function AboutSection({ about }: AboutSectionProps) {
  return (
    <Section id="sobre" title={about.title}>
      <div className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-14">
        <div className="space-y-4 text-lg text-pretty">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <ResponsiveImage
          image={about.image}
          sizes="(min-width: 72rem) 32rem, (min-width: 64rem) 45vw, 92vw"
          className="aspect-3/2 w-full rounded-xl"
        />
      </div>
      <ul className="mt-12 grid gap-8 sm:grid-cols-2">
        {about.team.map((member) => (
          <li key={member.id}>
            <TeamMemberCard member={member} />
          </li>
        ))}
      </ul>
      <div className="mt-8">
        <DemoNotice>História e equipe demonstrativas. As fotos são ilustrativas.</DemoNotice>
      </div>
    </Section>
  )
}
