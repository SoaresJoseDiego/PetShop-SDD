import { StarIcon } from 'lucide-react'

import { formatRating } from '@/lib/format'

const maxStars = 5

type RatingProps = {
  value: number
  count?: number
}

export function Rating({ value, count }: RatingProps) {
  return (
    <p className="flex flex-wrap items-center gap-x-2 font-semibold">
      <span aria-hidden="true" className="flex">
        {Array.from({ length: maxStars }, (_, index) => (
          <StarIcon
            key={index}
            className={
              index < Math.round(value)
                ? 'size-5 fill-accent stroke-foreground'
                : 'size-5 stroke-muted-foreground'
            }
            strokeWidth={1.25}
          />
        ))}
      </span>
      <span>
        {formatRating(value)} de {maxStars}
        {count !== undefined && `, ${count} avaliações`}
      </span>
    </p>
  )
}
