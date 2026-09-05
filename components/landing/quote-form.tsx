"use client"

import * as React from "react"
import {
  AlertCircleIcon,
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
      <div className="frame grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <Reveal>
          <h2 className="max-w-[18ch] font-display text-[2rem] leading-[1.08] font-extrabold tracking-[-0.03em] sm:text-[2.4rem]">
            Tell us what the room needs
          </h2>
          <p className="mt-5 max-w-[42ch] text-[16px] leading-relaxed text-muted-foreground">
            Send the department, the workload and the power and water you have. We reply
            with a specification and a delivered, installed price, usually within two
            working days.
          </p>

          <dl className="mt-10 flex flex-col gap-5 text-[14.5px]">
            <ContactRow icon={Mail01Icon} label="Email">
              <a href={`mailto:${company.email}`} className="link-underline">
                {company.email}
              </a>
            </ContactRow>
            <ContactRow icon={Call02Icon} label="Phone">
              {/* Stacked tel links need a 24px target each and clear space
                  between them, or two adjacent numbers become one fat finger. */}
              <span className="flex flex-col items-start">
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
              </span>
            </ContactRow>
            <ContactRow icon={Location01Icon} label="Office">
              <a
                href={company.address.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="link-underline"
              >
                {company.address.line}, {company.address.city}
              </a>
            </ContactRow>
            <ContactRow icon={Clock01Icon} label="Hours">
              {company.hours}
            </ContactRow>
          </dl>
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

function ContactRow({
  icon,
  label,
  children,
}: {
  icon: Parameters<typeof Icon>[0]["icon"]
  label: string
  children: React.ReactNode
}) {
  // One wrapper div holding the dt/dd pair directly: a `dl` may not have the
  // pair nested two levels down. The icon rides inside the term.
  return (
    <div>
      <dt className="flex items-center gap-2 text-[12px] tracking-[0.04em] text-muted-foreground uppercase">
        <Icon icon={icon} size={16} className="text-spruce" />
        {label}
      </dt>
      <dd className="mt-1.5 pl-6">{children}</dd>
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
          . Quote it if you call before we reply. Expect a specification and a delivered
          price within two working days.
        </p>
      </div>
      <Button variant="outline" onClick={onReset}>
        Send another enquiry
      </Button>
    </div>
  )
}
