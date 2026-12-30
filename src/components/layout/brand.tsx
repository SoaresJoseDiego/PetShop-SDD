import { PawPrintIcon } from 'lucide-react'

type BrandProps = {
  name: string
}

export function Brand({ name }: BrandProps) {
  return (
    <a href="#inicio" className="flex min-h-11 w-fit items-center gap-2 text-xl font-bold">
      <span className="rounded-full bg-accent p-1.5 text-accent-foreground">
        <PawPrintIcon aria-hidden="true" className="size-5" />
      </span>
      {name}
    </a>
  )
}
