import { ResponsiveImage } from '@/components/shared/responsive-image'
import type { TeamMember } from '@/types/content'

type TeamMemberCardProps = {
  member: TeamMember
}

export function TeamMemberCard({ member }: TeamMemberCardProps) {
  return (
    <div>
      <ResponsiveImage
        image={member.image}
        sizes="(min-width: 72rem) 34rem, (min-width: 40rem) 48vw, 92vw"
        className="aspect-3/2 w-full rounded-xl"
      />
      <h3 className="mt-4 text-xl font-bold">{member.name}</h3>
      <p className="font-medium text-primary">{member.role}</p>
      <p className="mt-1 text-pretty">{member.qualification}</p>
    </div>
  )
}
