import Image from 'next/image'

import { cn } from '@/lib/utils/cn'

/**
 * A brand's logo (Catalogue › Brands › Logo), scaled to fit the box `className` gives it without cropping.
 * The brand name is the alt text, so the logo can stand in for the name. White logo backgrounds blend into
 * tinted cards (mix-blend-multiply). SVG logos skip the image optimiser (it doesn't resize vector files).
 */
export function BrandLogo({ src, name, sizes = '160px', className }: { src: string; name: string; sizes?: string; className?: string }) {
  return (
    <span className={cn('relative block mix-blend-multiply', className)}>
      <Image src={src} alt={name} fill sizes={sizes} unoptimized={/\.svg(\?|$)/i.test(src)} className="object-contain" />
    </span>
  )
}
