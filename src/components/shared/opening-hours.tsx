import { formatTime, groupOpeningHours } from '@/lib/format'
import type { Business } from '@/types/content'

type OpeningHoursProps = {
  openingHours: Business['openingHours']
}

export function OpeningHours({ openingHours }: OpeningHoursProps) {
  return (
    <>
      <dl className="grid w-fit grid-cols-[auto_auto] gap-x-6 gap-y-1">
        {groupOpeningHours(openingHours).map(({ days, hours }) => (
          <div key={days} className="col-span-2 grid grid-cols-subgrid">
            <dt>{days}</dt>
            <dd className="font-semibold">
              {hours ? (
                <>
                  <time dateTime={hours.opens}>{formatTime(hours.opens)}</time> às{' '}
                  <time dateTime={hours.closes}>{formatTime(hours.closes)}</time>
                </>
              ) : (
                'Fechado'
              )}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-1">Fechado nos feriados.</p>
    </>
  )
}
