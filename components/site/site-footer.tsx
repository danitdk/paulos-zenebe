import Link from "next/link"
import { FacebookIcon, TelegramIcon } from "@hugeicons/core-free-icons"

import { BrandMark } from "@/components/site/brand-mark"
import { Icon } from "@/components/site/icon"
import { company, footerNav } from "@/lib/site"

const socialIcons = { Telegram: TelegramIcon, Facebook: FacebookIcon }

export function SiteFooter() {
  return (
    <footer className="bg-[var(--ink)] text-[var(--ink-foreground)]">
      <div className="frame py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
          <div>
            <BrandMark />
            <p className="mt-5 max-w-[34ch] text-[14px] leading-relaxed text-[var(--ink-muted)]">
              {company.summary}
            </p>

            {/* Each link keeps a 24px target, so stacked contact lines stay tappable. */}
            <address className="mt-7 flex flex-col items-start text-[14px] not-italic">
              <a
                href={company.address.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="link-underline inline-flex min-h-6 items-center py-0.5"
              >
                {company.address.line}, {company.address.city}, {company.address.country}
              </a>
              <a href={`mailto:${company.email}`} className="link-underline inline-flex min-h-6 items-center py-0.5">
                {company.email}
              </a>
              {company.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/\s/g, "")}`}
                  data-numeric
                  className="link-underline inline-flex min-h-6 items-center py-0.5"
                >
                  {phone}
                </a>
              ))}
            </address>

            <div className="mt-7 flex gap-2">
              {company.social.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={item.label}
                  className="grid size-9 place-items-center rounded-md ring-1 ring-[var(--ink-hairline)] transition-colors duration-300 ease-out-expo hover:bg-white/8 hover:text-spruce"
                >
                  <Icon
                    icon={socialIcons[item.icon as keyof typeof socialIcons]}
                    size={17}
                  />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer" className="grid gap-10 sm:grid-cols-3">
            {footerNav.map((group) => (
              <div key={group.heading}>
                <h2 className="font-display text-[13.5px] font-bold tracking-[-0.01em]">
                  {group.heading}
                </h2>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-[13.5px] text-[var(--ink-muted)] transition-colors duration-300 ease-out-expo hover:text-[var(--ink-foreground)]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[var(--ink-hairline)] pt-7 text-[12.5px] text-[var(--ink-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {company.legalName}. All rights reserved.
          </p>
          <p>Trading since {company.established}, Addis Ababa, Ethiopia.</p>
        </div>
      </div>
    </footer>
  )
}
