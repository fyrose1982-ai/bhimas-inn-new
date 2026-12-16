import type { SiteImage } from '../data/images'

interface Props {
  image: SiteImage
  sizes: string
  className?: string
  priority?: boolean
  position?: string
}

// Responsive image with explicit dimensions (prevents layout shift) and lazy loading.
export default function Picture({ image, sizes, className, priority = false, position }: Props) {
  return (
    <img
      className={className}
      style={position ? { objectPosition: position } : undefined}
      src={image.src}
      srcSet={image.srcSet}
      sizes={sizes}
      width={image.width}
      height={image.height}
      alt={image.alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      {...(priority ? { fetchPriority: 'high' as const } : {})}
    />
  )
}
