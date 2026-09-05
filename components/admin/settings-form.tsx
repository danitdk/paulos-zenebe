"use client"

import * as React from "react"
import { CheckmarkCircle02Icon, Loading03Icon } from "@hugeicons/core-free-icons"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { Icon } from "@/components/site/icon"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

/**
 * Company contact details.
 *
 * These are the values the site's header, footer and enquiry page all read, so
 * the form warns where a change is visible publicly. Validation is real:
 * a broken phone number here breaks a click-to-call link on every page.
 */

const schema = z.object({
  email: z.string().trim().email("Enter a valid address."),
  phonePrimary: z
    .string()
    .trim()
    .regex(/^\+?[0-9\s()-]{7,}$/, "Digits, spaces and the + sign only."),
  phoneSecondary: z
    .string()
    .trim()
    .regex(/^\+?[0-9\s()-]{7,}$/, "Digits, spaces and the + sign only."),
  addressLine: z.string().trim().min(2, "Enter the area or street."),
  city: z.string().trim().min(2, "Enter the city."),
  hours: z.string().trim().min(4, "Describe the opening hours."),
  mapUrl: z.string().trim().url("Enter a full URL, including https."),
})

type Values = z.infer<typeof schema>

export function SettingsForm({ defaults }: { defaults: Values }) {
  const [saveState, setSaveState] = React.useState<"idle" | "saving" | "saved">("idle")

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<Values>({ resolver: zodResolver(schema), defaultValues: defaults })

  React.useEffect(() => {
    if (saveState !== "saved") return
    const timer = setTimeout(() => setSaveState("idle"), 2600)
    return () => clearTimeout(timer)
  }, [saveState])

  async function onSubmit(values: Values) {
    setSaveState("saving")
    await new Promise((resolve) => setTimeout(resolve, 850))
    reset(values)
    setSaveState("saved")
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-lg bg-card ring-1 ring-border"
    >
      <div className="border-b border-border px-5 py-3.5">
        <h2 className="font-display text-[14px] font-bold tracking-[-0.015em]">
          Contact details
        </h2>
        <p className="mt-1 text-[12.5px] text-muted-foreground">
          Published in the header, the footer and the enquiry page.
        </p>
      </div>

      <div className="grid gap-5 p-5 sm:grid-cols-2">
        <Field id="email" label="Email" error={errors.email?.message} className="sm:col-span-2">
          <Input id="email" type="email" {...register("email")} aria-invalid={Boolean(errors.email)} />
        </Field>

        <Field id="phonePrimary" label="Primary phone" error={errors.phonePrimary?.message}>
          <Input
            id="phonePrimary"
            type="tel"
            {...register("phonePrimary")}
            aria-invalid={Boolean(errors.phonePrimary)}
          />
        </Field>

        <Field
          id="phoneSecondary"
          label="Second phone"
          error={errors.phoneSecondary?.message}
        >
          <Input
            id="phoneSecondary"
            type="tel"
            {...register("phoneSecondary")}
            aria-invalid={Boolean(errors.phoneSecondary)}
          />
        </Field>

        <Field id="addressLine" label="Area" error={errors.addressLine?.message}>
          <Input
            id="addressLine"
            {...register("addressLine")}
            aria-invalid={Boolean(errors.addressLine)}
          />
        </Field>

        <Field id="city" label="City" error={errors.city?.message}>
          <Input id="city" {...register("city")} aria-invalid={Boolean(errors.city)} />
        </Field>

        <Field
          id="hours"
          label="Opening hours"
          error={errors.hours?.message}
          className="sm:col-span-2"
        >
          <Input id="hours" {...register("hours")} aria-invalid={Boolean(errors.hours)} />
        </Field>

        <Field
          id="mapUrl"
          label="Map link"
          hint="Opens in a new tab from the footer and the enquiry page."
          error={errors.mapUrl?.message}
          className="sm:col-span-2"
        >
          <Input id="mapUrl" type="url" {...register("mapUrl")} aria-invalid={Boolean(errors.mapUrl)} />
        </Field>
      </div>

      <div className="flex flex-wrap items-center gap-3 border-t border-border px-5 py-4">
        <Button type="submit" variant="spruce" disabled={!isDirty || saveState === "saving"}>
          {saveState === "saving" ? (
            <>
              <Icon icon={Loading03Icon} size={15} className="motion-safe:animate-spin" />
              Saving
            </>
          ) : saveState === "saved" ? (
            <>
              <Icon icon={CheckmarkCircle02Icon} size={15} />
              Saved
            </>
          ) : (
            "Save details"
          )}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => reset(defaults)}
          disabled={!isDirty || saveState === "saving"}
        >
          Discard
        </Button>
        <p className="text-[12.5px] text-muted-foreground">
          {isDirty ? "Unsaved changes, visible publicly once saved." : "No unsaved changes."}
        </p>
      </div>
    </form>
  )
}

function Field({
  id,
  label,
  hint,
  error,
  className,
  children,
}: {
  id: string
  label: string
  hint?: string
  error?: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={className ? `flex flex-col gap-2 ${className}` : "flex flex-col gap-2"}>
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error ? (
        <p className="text-[12px] text-destructive">{error}</p>
      ) : hint ? (
        <p className="text-[12px] text-muted-foreground">{hint}</p>
      ) : null}
    </div>
  )
}
