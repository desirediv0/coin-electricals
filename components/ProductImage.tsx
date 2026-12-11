'use client'

import Image from 'next/image'
import { useState } from 'react'
import { cn } from '@/lib/utils'

export const finishFilters: Record<string, string> = {
  White: 'none',
  Metallic: 'grayscale(0.85) brightness(0.72) contrast(1.15)',
  Fenny: 'sepia(0.45) saturate(0.9) brightness(0.97)',
  Wooden: 'sepia(0.85) saturate(1.6) hue-rotate(-12deg) brightness(0.82)',
}

type ProductImageProps = {
  src: string
  alt: string
  sizes: string
  finish?: string
  priority?: boolean
  className?: string
}

export function ProductImage({ src, alt, sizes, finish, priority, className }: ProductImageProps) {
  const [loaded, setLoaded] = useState(false)
  return (
    <div className={cn('relative w-full shrink-0 overflow-hidden studio', className)}>
      {!loaded && <div aria-hidden="true" className="absolute inset-0 shimmer" />}
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        onLoad={() => setLoaded(true)}
        style={{ filter: finish ? finishFilters[finish] : undefined }}
        className={cn(
          'object-cover transition-all duration-700 group-hover:scale-[1.07]',
          loaded ? 'opacity-100' : 'opacity-0',
        )}
      />
    </div>
  )
}
