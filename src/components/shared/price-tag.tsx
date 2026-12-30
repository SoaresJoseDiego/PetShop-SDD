import { formatPrice } from '@/lib/format'

type PriceTagProps = {
  cents: number
  prefix?: string
}

/** Preço em forma de plaquinha de coleira. */
export function PriceTag({ cents, prefix }: PriceTagProps) {
  return (
    <p className="flex w-fit items-center gap-2.5 rounded-4xl bg-accent py-1.5 pr-4 pl-2.5 text-accent-foreground">
      <span aria-hidden="true" className="size-3 rounded-full bg-card ring-2 ring-foreground/25" />
      <span>
        {prefix && <span className="text-sm">{prefix} </span>}
        <span className="text-lg font-bold">{formatPrice(cents)}</span>
      </span>
    </p>
  )
}
