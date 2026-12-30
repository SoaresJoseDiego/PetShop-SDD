import { cn } from '@/lib/utils'
import type { ImageContent } from '@/types/content'

type ResponsiveImageProps = {
  image: ImageContent
  sizes: string
  priority?: boolean
  className?: string
}

export function ResponsiveImage({
  image,
  sizes,
  priority = false,
  className,
}: ResponsiveImageProps) {
  const { sources, img } = image.picture

  return (
    <picture>
      {Object.entries(sources).map(([format, srcSet]) => (
        <source key={format} type={`image/${format}`} srcSet={srcSet} sizes={sizes} />
      ))}
      <img
        src={img.src}
        width={img.w}
        height={img.h}
        alt={image.alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        className={cn('bg-muted object-cover', className)}
      />
    </picture>
  )
}
