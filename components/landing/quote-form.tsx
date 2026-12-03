"use client"

import * as React from "react"
import {
  AlertCircleIcon,
  ArrowUpRight01Icon,
  Call02Icon,
  CheckmarkCircle02Icon,
  Clock01Icon,
  Loading03Icon,
  Location01Icon,
  Mail01Icon,
} from "@hugeicons/core-free-icons"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { Reveal } from "@/components/motion/reveal"
import { Icon } from "@/components/site/icon"
import { Section } from "@/components/site/section"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { enquirySubjects } from "@/lib/data/content"
import { company } from "@/lib/site"
import { cn } from "@/lib/utils"

/**
 * Quote request. The single conversion action on the site.
 *
 * Every field carries a label above the control and helper text in the markup,
 * never a placeholder standing in for a label. Errors render below their field
 * and are announced, and the form has real idle, submitting, error and success
 * states rather than only the successful one.
 *
 * Submission is stubbed for the UI build: it resolves after a short delay and
 * mints a reference in the same shape the admin inbox expects, so wiring the
 * real endpoint later is a change to `submitEnquiry` alone.
 */

/**
 * Office location configuration for the contact card and embedded Google Map.
 * Replace `embedUrl` / `mapsUrl` with exact coordinates or a verified Place URL anytime.
 */
const OFFICE_LOCATION = {
  label: "Megenagna, Addis Ababa, Ethiopia",
  embedUrl:
    "https://www.google.com/maps?q=Megenagna,+Addis+Ababa,+Ethiopia&output=embed",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Megenagna+Addis+Ababa+Ethiopia",
} as const

const schema = z.object({
  name: z.string().trim().min(2, "Enter the name we should reply to."),
  organisation: z.string().trim().min(2, "Enter your hospital, clinic or company."),
  email: z.string().trim().email("Enter an email address we can reply to."),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a phone number, including the country code.")
    .regex(/^[+0-9\s()-]+$/, "Use digits, spaces and the + sign only."),
  city: z.string().trim().min(2, "Enter the city we would be delivering to."),
  subject: z.enum(enquirySubjects.map((option) => option.value)),
  message: z
    .string()
    .trim()
    .min(20, "A sentence or two about what you need helps us quote accurately."),
})

type Values = z.infer<typeof schema>

type Status =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "error"; message: string }
  | { state: "sent"; reference: string }

/** Stub transport. Replace with the real endpoint at integration time. */
async function submitEnquiry(values: Values): Promise<{ reference: string }> {
  await new Promise((resolve) => setTimeout(resolve, 1100))
  // The stub surfaces the error path too, so the state is real rather than
  // theoretical: an address on this domain is treated as a rejected submission.
  if (values.email.endsWith("@example.com")) {
    throw new Error("We could not send that. Check the address and try again.")
  }
  const stamp = Date.now().toString().slice(-5)
  return { reference: `PZ-${new Date().getFullYear()}-${stamp}` }
}

export function QuoteForm() {
  const [status, setStatus] = React.useState<Status>({ state: "idle" })

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      organisation: "",
      email: "",
      phone: "",
      city: "",
      subject: "medical-equipment",
      message: "",
    },
  })

  async function onSubmit(values: Values) {
    setStatus({ state: "submitting" })
    try {
      const { reference } = await submitEnquiry(values)
      setStatus({ state: "sent", reference })
      reset()
    } catch (error) {
      setStatus({
        state: "error",
        message:
          error instanceof Error ? error.message : "Something went wrong. Try again.",
      })
    }
  }

  return (
    <Section id="quote" tone="muted">
      <div className="frame grid items-start gap-12 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-14 xl:gap-16">
        <Reveal>
          <h2 className="max-w-[18ch] font-display text-[2rem] leading-[1.08] font-extrabold tracking-[-0.03em] sm:text-[2.4rem]">
            Tell us what the room needs
          </h2>
          <p className="mt-5 max-w-[44ch] text-[16px] leading-relaxed text-muted-foreground">
            Share your facility, department, or export requirements. Our sales and
            biomedical engineering teams will review your request and reply promptly with
            product details and pricing.
          </p>

          <dl className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <ContactCard icon={Mail01Icon} label="Email">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <a
                  href={`mailto:${company.email}`}
                  className="link-underline inline-block break-all transition-colors duration-200 hover:text-spruce"
                >
                  {company.email}
                </a>
                <a
                  href={`mailto:${company.email}`}
                  className="inline-flex shrink-0 items-center gap-1 rounded-md bg-[var(--spruce-surface)] px-2.5 py-1 text-[12px] font-semibold text-spruce ring-1 ring-[var(--spruce-hairline)] transition-colors duration-200 hover:bg-spruce hover:text-[var(--spruce-ink)]"
                >
                  Email Us
                </a>
              </div>
            </ContactCard>

            <ContactCard icon={Call02Icon} label="Phone">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  {company.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                      data-numeric
                      className="link-underline inline-flex min-h-6 items-center py-0.5 transition-colors duration-200 hover:text-spruce"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
                <a
                  href={`tel:${company.phones[0].replace(/[^\d+]/g, "")}`}
                  className="inline-flex shrink-0 items-center gap-1 rounded-md bg-[var(--spruce-surface)] px-2.5 py-1 text-[12px] font-semibold text-spruce ring-1 ring-[var(--spruce-hairline)] transition-colors duration-200 hover:bg-spruce hover:text-[var(--spruce-ink)]"
                >
                  Call Us
                </a>
              </div>
            </ContactCard>

            <ContactCard icon={Location01Icon} label="Office">
              <a
                href={OFFICE_LOCATION.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline inline-flex items-center gap-1.5 transition-colors duration-200 hover:text-spruce"
              >
                <span>
                  {company.address.line}, {company.address.city}
                </span>
                <Icon
                  icon={ArrowUpRight01Icon}
                  size={14}
                  strokeWidth={2.2}
                  className="text-spruce"
                />
              </a>
            </ContactCard>

            <ContactCard icon={Clock01Icon} label="Hours">
              <span>{company.hours}</span>
            </ContactCard>
          </dl>

          <div className="mt-4 overflow-hidden rounded-xl border border-border bg-card shadow-ambient">
            <iframe
              title={`Office location map — ${OFFICE_LOCATION.label}`}
              src={OFFICE_LOCATION.embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-56 w-full border-0 sm:h-64"
            />
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-card px-4 py-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--spruce-surface)] text-spruce ring-1 ring-[var(--spruce-hairline)]">
                  <Icon icon={Location01Icon} size={16} strokeWidth={2.2} />
                </span>
                <span className="truncate text-[13.5px] font-medium text-foreground">
                  {OFFICE_LOCATION.label}
                </span>
              </div>
              <a
                href={OFFICE_LOCATION.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-[var(--spruce-surface)] px-3 py-1.5 text-[12.5px] font-semibold text-spruce ring-1 ring-[var(--spruce-hairline)] transition-colors duration-200 hover:bg-spruce hover:text-[var(--spruce-ink)]"
              >
                <span>Open in Google Maps</span>
                <Icon icon={ArrowUpRight01Icon} size={14} strokeWidth={2.2} />
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="rounded-lg bg-card p-6 shadow-ambient ring-1 ring-border md:p-8">
            {status.state === "sent" ? (
              <SentPanel
                reference={status.reference}
                onReset={() => setStatus({ state: "idle" })}
              />
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
                {status.state === "error" ? (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-md bg-destructive/8 p-3.5 text-[13.5px] text-destructive ring-1 ring-destructive/25"
                  >
                    <Icon icon={AlertCircleIcon} size={17} className="mt-px" />
                    <p>{status.message}</p>
                  </div>
                ) : null}

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field
                    id="name"
                    label="Your name"
                    error={errors.name?.message}
                    {...register("name")}
                    autoComplete="name"
                  />
                  <Field
                    id="organisation"
                    label="Hospital, clinic or company"
                    error={errors.organisation?.message}
                    {...register("organisation")}
                    autoComplete="organization"
                  />
                  <Field
                    id="email"
                    label="Email"
                    type="email"
                    error={errors.email?.message}
                    {...register("email")}
                    autoComplete="email"
                  />
                  <Field
                    id="phone"
                    label="Phone"
                    type="tel"
                    hint="Include the country code."
                    error={errors.phone?.message}
                    {...register("phone")}
                    autoComplete="tel"
                  />
                  <Field
                    id="city"
                    label="Delivery city"
                    error={errors.city?.message}
                    {...register("city")}
                    autoComplete="address-level2"
                  />

                  <div className="flex flex-col gap-2">
                    <Label htmlFor="subject">What is this about</Label>
                    {/* A native select here on purpose: it is one of six fixed
                        options, and the platform control is faster to use on a
                        phone than any styled listbox. */}
                    <select
                      id="subject"
                      {...register("subject")}
                      className={cn(
                        "h-9 w-full rounded-md border border-border bg-input/25 px-3 text-sm",
                        "transition-[box-shadow,border-color] outline-none",
                        "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30"
                      )}
                    >
                      {enquirySubjects.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    <p className="text-[12px] text-muted-foreground">
                      Routes your enquiry to the right desk.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="message">What do you need</Label>
                  <Textarea
                    id="message"
                    rows={5}
                    {...register("message")}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? "message-error" : "message-hint"
                    }
                    className="min-h-28 resize-y"
                  />
                  {errors.message ? (
                    <p id="message-error" className="text-[12.5px] text-destructive">
                      {errors.message.message}
                    </p>
                  ) : (
                    <p id="message-hint" className="text-[12px] text-muted-foreground">
                      Department, expected workload, and any power or water constraints.
                    </p>
                  )}
                </div>

                <div className="mt-1 flex flex-wrap items-center gap-4">
                  <Button
                    type="submit"
                    variant="spruce"
                    size="lg"
                    disabled={status.state === "submitting"}
                    className="h-11 px-5"
                  >
                    {status.state === "submitting" ? (
                      <>
                        <Icon
                          icon={Loading03Icon}
                          size={16}
                          className="motion-safe:animate-spin"
                        />
                        Sending
                      </>
                    ) : (
                      "Send enquiry"
                    )}
                  </Button>
                  <p className="text-[12.5px] text-muted-foreground">
                    We reply from {company.email}.
                  </p>
                </div>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

/* -------------------------------------------------------------------------- */

const Field = React.forwardRef<
  HTMLInputElement,
  React.ComponentPropsWithoutRef<"input"> & {
    id: string
    label: string
    hint?: string
    error?: string
  }
>(function Field({ id, label, hint, error, className, ...props }, ref) {
  const hintId = `${id}-hint`
  const errorId = `${id}-error`

  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        ref={ref}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        className={className}
        {...props}
      />
      {error ? (
        <p id={errorId} className="text-[12.5px] text-destructive">
          {error}
        </p>
      ) : hint ? (
        <p id={hintId} className="text-[12px] text-muted-foreground">
          {hint}
        </p>
      ) : null}
    </div>
  )
})

function ContactCard({
  icon,
  label,
  children,
}: {
  icon: Parameters<typeof Icon>[0]["icon"]
  label: string
  children: React.ReactNode
}) {
  // One wrapper div holding the dt/dd pair directly: a `dl` may not have the
  // pair nested two levels down.
  return (
    <div className="flex items-start gap-3.5 rounded-xl border border-border bg-card p-3.5 shadow-ambient transition-[border-color,box-shadow,transform] duration-300 ease-spatial hover:-translate-y-[1px] hover:border-[var(--spruce-hairline)] hover:shadow-raised sm:p-4">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--spruce-surface)] text-spruce ring-1 ring-[var(--spruce-hairline)]">
        <Icon icon={icon} size={20} strokeWidth={2.2} />
      </span>
      <div className="min-w-0 flex-1">
        <dt className="font-mono text-[11px] font-semibold tracking-[0.12em] text-muted-foreground uppercase">
          {label}
        </dt>
        <dd className="mt-1 text-[14.5px] font-medium leading-snug text-foreground">
          {children}
        </dd>
      </div>
    </div>
  )
}

function SentPanel({
  reference,
  onReset,
}: {
  reference: string
  onReset: () => void
}) {
  return (
    <div className="flex flex-col items-start gap-5 py-6">
      <Icon icon={CheckmarkCircle02Icon} size={30} className="text-spruce" />
      <div>
        <h3 className="font-display text-[1.4rem] leading-tight font-extrabold tracking-[-0.02em]">
          Enquiry received
        </h3>
        <p className="mt-3 max-w-[42ch] text-[15px] leading-relaxed text-muted-foreground">
          Your reference is{" "}
          <span data-numeric className="text-foreground">
            {reference}
          </span>
          . Quote it if you call before we reply. Our sales and biomedical engineering teams will review your request promptly.

        </p>
      </div>
      <Button variant="outline" onClick={onReset}>
        Send another enquiry
      </Button>
    </div>
  )
}
