import { IconArrowRight } from '@tabler/icons-react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { Breadcrumbs } from '@/components/catalog/Breadcrumbs'
import { SmileUnderline } from '@/components/ui/SectionHeader'
import { getCategoryArt, getCategoryTree } from '@/lib/catalog/server'
import { cn } from '@/lib/utils/cn'

export const metadata: Metadata = { title: 'All categories', alternates: { canonical: '/categories' } }
export const revalidate = 600

const tintBg: Record<string, string> = {
  skincare: 'bg-tint-skincare', hair: 'bg-tint-hair', body: 'bg-tint-body', lips: 'bg-tint-lips',
  fragrance: 'bg-tint-fragrance', chocolate: 'bg-tint-chocolate', footwear: 'bg-tint-footwear', gifts: 'bg-tint-gifts', sky: 'bg-tint-sky',
}

/**
 * Category directory (also the "Categories" tab of the mobile bottom nav). Each card: name, blurb and a
 * link on the left, the category's artwork (Catalogue › Categories › Tile image) on the right, and its
 * sub-categories underneath. White artwork backgrounds melt into the card colour (mix-blend-multiply on
 * the element that moves on hover).
 */
export default async function CategoriesPage() {
  const [{ roots }, art] = await Promise.all([getCategoryTree(), getCategoryArt()])
  return (
    <div className="container-site py-6 md:py-8">
      <Breadcrumbs items={[{ name: 'Categories', href: '/categories' }]} />
      <header className="mb-8 mt-4 flex flex-col gap-1">
        <h1 className="text-3xl font-extrabold md:text-[2.75rem]">Shop by category</h1>
        <SmileUnderline className="mt-0.5" />
      </header>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {roots.map((c) => (
          <li key={c.slug} className={cn('flex flex-col rounded-2xl p-5', tintBg[c.tint] ?? 'bg-tint-sky')}>
            <Link href={c.href} className="group mb-4 flex items-start gap-3">
              <span className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="block font-display text-xl font-bold">{c.name}</span>
                {c.blurb && <span className="text-sm text-ink-600">{c.blurb}</span>}
                <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white/90 shadow-soft transition-transform duration-300 group-hover:translate-x-1">
                    <IconArrowRight size={17} />
                  </span>
                  <span>Shop all</span>
                </span>
              </span>
              {art[c.slug] ? (
                <span
                  aria-hidden
                  className="relative -mr-2 -mt-1 size-28 shrink-0 mix-blend-multiply transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:-translate-y-1 group-hover:scale-[1.05] md:size-32"
                >
                  <Image src={art[c.slug]} alt="" fill sizes="128px" className="object-contain" />
                </span>
              ) : null}
            </Link>
            {c.children.length > 0 && (
              <ul className="mt-auto flex flex-wrap gap-1.5">
                {c.children.map((s) => (
                  <li key={s.slug}>
                    <Link href={s.href} className="inline-flex h-9 items-center rounded-full bg-white/80 px-3 text-sm font-medium hover:bg-white">
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
