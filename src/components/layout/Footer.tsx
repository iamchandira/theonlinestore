import {
  IconBrandFacebook,
  IconBrandInstagram,
  IconBrandTiktok,
  IconBrandWhatsapp,
  IconBrandYoutube,
  IconClock,
  IconMail,
  IconPhone,
} from '@tabler/icons-react'
import Image from 'next/image'
import Link from 'next/link'

import { footerNav, linkIsLive } from '@/config/navigation'
import { site } from '@/config/site'
import type { StorePublic } from '@/lib/store/settings'
import { cn } from '@/lib/utils/cn'

/**
 * "We accept" logos (official artwork in public/payments) for the payment methods shoppers can use now that
 * have a brand mark: card networks when card payments are on, then Koko and Mintpay. Every logo sits in a
 * same-size white tile so the row reads as one set on any screen.
 */
const PAYMENT_LOGOS: Record<string, { src: string; alt: string; width: number; height: number; className?: string }[]> = {
  Cards: [
    { src: '/payments/visa.svg', alt: 'Visa', width: 47, height: 16, className: 'h-3.5' },
    { src: '/payments/mastercard.svg', alt: 'Mastercard', width: 32, height: 20, className: 'h-5' },
  ],
  Koko: [{ src: '/payments/koko.png', alt: 'Koko', width: 52, height: 16, className: 'h-4' }],
  Mintpay: [{ src: '/payments/mintpay.png', alt: 'Mintpay', width: 61, height: 16, className: 'h-4' }],
}

/** Contact, social links and payment methods come from Admin › Settings (Store details, Payments). */
export function Footer({ store }: { store: StorePublic }) {
  const c = store.contact
  const logos = store.paymentMethods.flatMap((p) => PAYMENT_LOGOS[p] ?? [])
  const social = [
    { href: store.social.facebook, label: 'Facebook', Icon: IconBrandFacebook },
    { href: store.social.instagram, label: 'Instagram', Icon: IconBrandInstagram },
    { href: store.social.tiktok, label: 'TikTok', Icon: IconBrandTiktok },
    { href: store.social.youtube, label: 'YouTube', Icon: IconBrandYoutube },
    { href: c.whatsapp ? `https://wa.me/${c.whatsapp}` : '', label: 'WhatsApp', Icon: IconBrandWhatsapp },
  ].filter((x) => x.href)
  return (
    <footer className="bg-ink-900 pb-24 text-ink-200 md:pb-0">
      <div className="container-site grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-12">
        <div className="flex flex-col gap-5">
          <div className="inline-flex w-fit rounded-md bg-white px-4 py-3">
            <Image src="/brand/logo-header.png" alt="The Online Store" width={740} height={176} className="h-10 w-auto" />
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ink-300">
            Genuine beauty, fragrances, footwear, gifts and chocolates, delivered with care to every corner of Sri Lanka.
          </p>
          <ul className="flex flex-col gap-2.5 text-sm">
            {c.phone && (
              <li>
                <a href={`tel:${c.phone.replace(/\s/g, '')}`} className="inline-flex items-center gap-2.5 hover:text-white">
                  <IconPhone size={18} className="text-sunset-400" /> {c.phone}
                </a>
              </li>
            )}
            {c.email && (
              <li>
                <a href={`mailto:${c.email}`} className="inline-flex items-center gap-2.5 hover:text-white">
                  <IconMail size={18} className="text-sunset-400" /> {c.email}
                </a>
              </li>
            )}
            {c.hours && (
              <li className="inline-flex items-center gap-2.5">
                <IconClock size={18} className="text-sunset-400" /> {c.hours}
              </li>
            )}
            {c.address && <li className="whitespace-pre-line text-ink-300">{c.address}</li>}
          </ul>
          <div className="flex gap-2">
            {social.map(({ href, label, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} (opens in a new tab)`} className="grid size-11 place-items-center rounded-full bg-white/8 transition-colors hover:bg-sunset-600 hover:text-white">
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>

        {(
          [
            ['Shop', footerNav.shop.filter((l) => linkIsLive(l.href, new Set(store.categories)))],
            ['Help', footerNav.help],
            ['The Online Store', footerNav.company],
          ] as const
        ).map(([title, links]) => (
          <nav key={title} aria-label={title}>
            <h2 className="mb-4 font-display text-base font-semibold text-white">{title}</h2>
            <ul className="flex flex-col gap-1">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-block py-1.5 text-sm text-ink-300 transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      {/* Copyright on the left, "We accept" on the right (clear of the chat / WhatsApp button); stacked and
          centred on phones, logos first */}
      <div className="border-t border-white/10">
        <div className="container-site flex flex-col-reverse items-center gap-5 py-6 md:flex-row md:justify-between md:gap-8 md:pr-24">
          <p className="text-center text-xs leading-relaxed text-ink-400 md:text-left">
            © {new Date().getFullYear()} {store.name} ({site.domain}).<span className="hidden sm:inline"> </span>
            <br className="sm:hidden" />
            All rights reserved.
          </p>
          {logos.length > 0 && (
            <div className="flex flex-col items-center gap-2.5 md:flex-row md:gap-4">
              <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-ink-400">We accept</span>
              <ul className="flex flex-wrap justify-center gap-2">
                {logos.map((l) => (
                  <li key={l.alt} className="grid h-9 w-15 place-items-center rounded-sm bg-white shadow-[0_1px_0_rgb(0_0_0/0.2)]">
                    <Image src={l.src} alt={l.alt} width={l.width} height={l.height} unoptimized className={cn('w-auto max-w-12', l.className)} />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </footer>
  )
}
