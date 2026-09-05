"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { AlertCircleIcon, Loading03Icon } from "@hugeicons/core-free-icons"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { Icon } from "@/components/site/icon"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

/**
 * Sign-in form.
 *
 * NOTE FOR INTEGRATION: this is an interface stub with no authentication behind
 * it. It validates the shape of the input and then navigates. It performs no
 * credential check, sets no session, and must not be shipped to a public URL as
 * the only thing standing in front of `/admin`. Wire it to the real identity
 * provider, and protect the admin routes server-side, before deploying
 * anywhere the admin is reachable.
 */

const schema = z.object({
  email: z.string().trim().email("Enter your work email address."),
  password: z.string().min(8, "Passwords are at least eight characters."),
  remember: z.boolean(),
})

type Values = z.infer<typeof schema>

export function LoginForm() {
  const router = useRouter()
  const [status, setStatus] = React.useState<"idle" | "submitting" | "error">("idle")
  const [remember, setRemember] = React.useState(true)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", password: "", remember: true },
  })

  async function onSubmit(values: Values) {
    setStatus("submitting")
    await new Promise((resolve) => setTimeout(resolve, 900))

    // Stub. The demo rejects one address so the error state is reachable while
    // the interface is being reviewed.
    if (values.email.endsWith("@example.com")) {
      setStatus("error")
      return
    }

    router.push("/admin")
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
      {status === "error" ? (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-md bg-destructive/8 p-3.5 text-[13px] text-destructive ring-1 ring-destructive/25"
        >
          <Icon icon={AlertCircleIcon} size={16} className="mt-px" />
          <p>Those details did not match an account. Check the address and try again.</p>
        </div>
      ) : null}

      <div className="flex flex-col gap-2">
        <Label htmlFor="email">Work email</Label>
        <Input
          id="email"
          type="email"
          autoComplete="username"
          {...register("email")}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          className="h-10"
        />
        {errors.email ? (
          <p id="email-error" className="text-[12.5px] text-destructive">
            {errors.email.message}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          type="password"
          autoComplete="current-password"
          {...register("password")}
          aria-invalid={Boolean(errors.password)}
          aria-describedby={errors.password ? "password-error" : undefined}
          className="h-10"
        />
        {errors.password ? (
          <p id="password-error" className="text-[12.5px] text-destructive">
            {errors.password.message}
          </p>
        ) : null}
      </div>

      <label className="flex cursor-pointer items-center gap-2.5 text-[13.5px]">
        <Checkbox
          checked={remember}
          onCheckedChange={(checked) => setRemember(checked)}
          {...register("remember")}
        />
        Keep me signed in on this device
      </label>

      <Button
        type="submit"
        variant="spruce"
        size="lg"
        disabled={status === "submitting"}
        className="h-11 w-full"
      >
        {status === "submitting" ? (
          <>
            <Icon icon={Loading03Icon} size={16} className="motion-safe:animate-spin" />
            Signing in
          </>
        ) : (
          "Sign in"
        )}
      </Button>
    </form>
  )
}
