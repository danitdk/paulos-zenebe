import type { Metadata } from "next"
import Image from "next/image"

import { LoginForm } from "@/components/admin/login-form"
import { BrandMark } from "@/components/site/brand-mark"
import { company } from "@/lib/site"
import { image } from "@/lib/images"

export const metadata: Metadata = {
  title: "Sign in",
  robots: { index: false, follow: false },
}

/**
 * Sign in.
 *
 * Deliberately outside the admin route group so it does not inherit the shell:
 * a sign-in screen showing a navigation rail the visitor cannot use is a
 * common and confusing mistake.
 */
export default function LoginPage() {
  const plate = image("warehouseGrain")

  return (
    <div className="grid min-h-svh lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <div className="flex flex-col justify-between gap-10 px-6 py-10 md:px-12 lg:px-16">
        <BrandMark />

        <div className="max-w-[26rem]">
          <h1 className="font-display text-[1.9rem] leading-[1.1] font-extrabold tracking-[-0.03em]">
            Sign in to the admin
          </h1>
          <p className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground">
            Catalogue, enquiries and landing page content for {company.legalName}.
          </p>

          <div className="mt-8">
            <LoginForm />
          </div>
        </div>

        <p className="text-[12px] text-muted-foreground">
          Trouble signing in? Contact {company.email}.
        </p>
      </div>

      {/* Plate. Hidden below `lg` rather than shrunk, because a 120px tall
          decorative strip above a form is worse than no image. */}
      <div className="relative hidden lg:block">
        <Image
          src={plate.src}
          alt={plate.alt}
          fill
          priority
          sizes="52vw"
          placeholder="blur"
          className="object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-[oklch(0.13_0.01_118/0.65)] to-transparent"
        />
      </div>
    </div>
  )
}
