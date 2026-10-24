"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowLeft01Icon,
  CheckmarkCircle02Icon,
  Delete02Icon,
  Loading03Icon,
  PlusSignIcon,
} from "@hugeicons/core-free-icons"
import { zodResolver } from "@hookform/resolvers/zod"
import { useFieldArray, useForm, type FieldErrors } from "react-hook-form"
import { z } from "zod"

import { Icon } from "@/components/site/icon"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { categories, partners } from "@/lib/data/catalog"
import { resolveImage } from "@/lib/images"
import { media } from "@/lib/data/admin"
import { cn } from "@/lib/utils"
import type { Product } from "@/lib/data/types"

/**
 * Product editor, used for both a new line and an existing one.
 *
 * Grouped into four tabs because the whole record is long and the person
 * editing it is usually changing one part: the commercial copy, the
 * specification, the photograph, or where it appears. A single scrolling form
 * would make every edit a hunt.
 *
 * Repeatable specification rows and included items use field arrays, so a row
 * can be added or removed without the surrounding values being retyped.
 * Saving is stubbed for the interface build.
 */

const schema = z.object({
  name: z.string().trim().min(3, "Give the line a name."),
  brand: z.string().min(1, "Pick the manufacturer."),
  model: z.string().trim().min(1, "Enter the model designation."),
  category: z.string().min(1, "Pick a category."),
  summary: z
    .string()
    .trim()
    .min(20, "One sentence, and it appears on the catalogue card.")
    .max(200, "Keep the card summary under 200 characters."),
  description: z
    .array(z.object({ text: z.string().trim().min(40, "Write at least a short paragraph.") }))
    .min(1, "Add at least one paragraph."),
  image: z.string().min(1, "Choose a photograph."),
  availability: z.enum(["in-stock", "lead-time", "indent-order"]),
  // Parsed by the input via `valueAsNumber`, so the schema takes a real number
  // rather than coercing an unknown and widening the form's input type.
  leadTimeDays: z
    .number({ error: "Enter the lead time in working days." })
    .int("Whole days only.")
    .min(0, "Cannot be negative.")
    .max(365, "Use 365 or fewer days."),
  specs: z
    .array(
      z.object({
        label: z.string().trim().min(2, "Name the property."),
        value: z.string().trim().min(1, "Enter a value."),
      })
    )
    .min(1, "Add at least one specification row."),
  included: z.array(z.object({ text: z.string().trim().min(3, "Describe the item.") })),
  marks: z.array(z.string()),
  featured: z.boolean(),
})

type Values = z.infer<typeof schema>

const AVAILABILITY = [
  { value: "in-stock", label: "In stock in Addis Ababa" },
  { value: "lead-time", label: "On lead time" },
  { value: "indent-order", label: "Indent order" },
] as const

const MARKS = ["CE", "ISO 13485", "FDA 510(k)"]

function toValues(product?: Product): Values {
  return {
    name: product?.name ?? "",
    brand: product?.brand ?? "",
    model: product?.model ?? "",
    category: product?.category ?? "",
    summary: product?.summary ?? "",
    description: (product?.description ?? [""]).map((text) => ({ text })),
    image: product?.image ?? "",
    availability: product?.availability ?? "lead-time",
    leadTimeDays: product?.leadTimeDays ?? 30,
    specs: product?.specs ?? [{ label: "", value: "" }],
    included: (product?.included ?? []).map((text) => ({ text })),
    marks: product?.marks ?? [],
    featured: product?.featured ?? false,
  }
}

export function ProductEditor({ product }: { product?: Product }) {
  const [saveState, setSaveState] = React.useState<"idle" | "saving" | "saved">("idle")

  const form = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: toValues(product),
    mode: "onBlur",
  })

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isDirty },
  } = form

  const specs = useFieldArray({ control: form.control, name: "specs" })
  const paragraphs = useFieldArray({ control: form.control, name: "description" })
  const included = useFieldArray({ control: form.control, name: "included" })

  const image = watch("image")
  const marks = watch("marks")
  const featured = watch("featured")

  React.useEffect(() => {
    if (saveState !== "saved") return
    const timer = setTimeout(() => setSaveState("idle"), 2600)
    return () => clearTimeout(timer)
  }, [saveState])

  async function onSubmit(values: Values) {
    setSaveState("saving")
    await new Promise((resolve) => setTimeout(resolve, 900))
    // Stub. The real call replaces this line and nothing else in the component.
    reset(values)
    setSaveState("saved")
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <Link
        href="/admin/products"
        className="mb-5 inline-flex items-center gap-1.5 text-[12.5px] text-muted-foreground transition-colors duration-300 ease-out-expo hover:text-foreground"
      >
        <Icon icon={ArrowLeft01Icon} size={15} />
        All equipment
      </Link>

      <header className="mb-6">
        <h1 className="font-display text-[1.6rem] leading-tight font-extrabold tracking-[-0.025em]">
          {product ? product.name : "New equipment line"}
        </h1>
        <p className="mt-1.5 text-[13.5px] text-muted-foreground">
          {product
            ? `${product.brand} ${product.model}, published to the catalogue.`
            : "Nothing is published until you save."}
        </p>
      </header>

      <ErrorSummary errors={errors} />

      <Tabs defaultValue="details" className="gap-6">
        <TabsList
          variant="line"
          className="h-auto gap-0 rounded-none border-b border-border p-0"
        >
          {[
            { value: "details", label: "Details" },
            { value: "spec", label: "Specification" },
            { value: "media", label: "Photograph" },
            { value: "publishing", label: "Publishing" },
          ].map((tab) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              className="h-10 flex-none rounded-none px-4 text-[13.5px] font-medium after:bottom-[-1px] after:h-[2px] after:bg-spruce data-active:bg-transparent data-active:text-foreground dark:data-active:bg-transparent"
            >
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {/* ------------------------------------------------------- details */}
        <TabsContent value="details">
          <Panel>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="name" label="Name" error={errors.name?.message} className="sm:col-span-2">
                <Input id="name" {...register("name")} aria-invalid={Boolean(errors.name)} />
              </Field>

              <Field id="brand" label="Manufacturer" error={errors.brand?.message}>
                <Select id="brand" {...register("brand")} invalid={Boolean(errors.brand)}>
                  <option value="">Select a manufacturer</option>
                  {partners.map((partner) => (
                    <option key={partner.slug} value={partner.name}>
                      {partner.name}
                    </option>
                  ))}
                </Select>
              </Field>

              <Field
                id="model"
                label="Model"
                hint="As printed on the unit."
                error={errors.model?.message}
              >
                <Input id="model" {...register("model")} aria-invalid={Boolean(errors.model)} />
              </Field>

              <Field id="category" label="Category" error={errors.category?.message}>
                <Select
                  id="category"
                  {...register("category")}
                  invalid={Boolean(errors.category)}
                >
                  <option value="">Select a category</option>
                  {categories.map((item) => (
                    <option key={item.slug} value={item.slug}>
                      {item.name}
                    </option>
                  ))}
                </Select>
              </Field>

              <Field
                id="leadTimeDays"
                label="Lead time"
                hint="Working days from order to delivery."
                error={errors.leadTimeDays?.message}
              >
                <Input
                  id="leadTimeDays"
                  type="number"
                  min={0}
                  max={365}
                  {...register("leadTimeDays", { valueAsNumber: true })}
                  aria-invalid={Boolean(errors.leadTimeDays)}
                />
              </Field>

              <Field
                id="summary"
                label="Card summary"
                hint="One sentence. This is what a buyer reads on the catalogue card."
                error={errors.summary?.message}
                className="sm:col-span-2"
              >
                <Textarea
                  id="summary"
                  rows={2}
                  {...register("summary")}
                  aria-invalid={Boolean(errors.summary)}
                  className="min-h-16 resize-y"
                />
              </Field>
            </div>
          </Panel>

          <Panel title="Description" className="mt-3">
            <RepeatableList
              addLabel="Add paragraph"
              onAdd={() => paragraphs.append({ text: "" })}
              emptyLabel="No paragraphs yet."
              count={paragraphs.fields.length}
            >
              {paragraphs.fields.map((field, index) => (
                <li key={field.id} className="flex gap-2">
                  <div className="flex-1">
                    <Textarea
                      rows={3}
                      aria-label={`Paragraph ${index + 1}`}
                      {...register(`description.${index}.text`)}
                      aria-invalid={Boolean(errors.description?.[index]?.text)}
                      className="min-h-20 resize-y"
                    />
                    {errors.description?.[index]?.text ? (
                      <p className="mt-1.5 text-[12px] text-destructive">
                        {errors.description[index]?.text?.message}
                      </p>
                    ) : null}
                  </div>
                  <RemoveButton
                    label={`Remove paragraph ${index + 1}`}
                    disabled={paragraphs.fields.length === 1}
                    onClick={() => paragraphs.remove(index)}
                  />
                </li>
              ))}
            </RepeatableList>
          </Panel>
        </TabsContent>

        {/* ---------------------------------------------------------- spec */}
        <TabsContent value="spec">
          <Panel
            title="Specification rows"
            description="These render as one block on the product page, so keep labels short and consistent across the catalogue."
          >
            <RepeatableList
              addLabel="Add row"
              onAdd={() => specs.append({ label: "", value: "" })}
              emptyLabel="No specification rows yet."
              count={specs.fields.length}
            >
              {specs.fields.map((field, index) => (
                <li key={field.id} className="flex gap-2">
                  <div className="grid flex-1 gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
                    <div>
                      <Input
                        placeholder="Property"
                        aria-label={`Property ${index + 1}`}
                        {...register(`specs.${index}.label`)}
                        aria-invalid={Boolean(errors.specs?.[index]?.label)}
                      />
                      {errors.specs?.[index]?.label ? (
                        <p className="mt-1.5 text-[12px] text-destructive">
                          {errors.specs[index]?.label?.message}
                        </p>
                      ) : null}
                    </div>
                    <div>
                      <Input
                        placeholder="Value"
                        aria-label={`Value ${index + 1}`}
                        {...register(`specs.${index}.value`)}
                        aria-invalid={Boolean(errors.specs?.[index]?.value)}
                      />
                      {errors.specs?.[index]?.value ? (
                        <p className="mt-1.5 text-[12px] text-destructive">
                          {errors.specs[index]?.value?.message}
                        </p>
                      ) : null}
                    </div>
                  </div>
                  <RemoveButton
                    label={`Remove row ${index + 1}`}
                    disabled={specs.fields.length === 1}
                    onClick={() => specs.remove(index)}
                  />
                </li>
              ))}
            </RepeatableList>
          </Panel>

          <Panel
            title="Included in the quoted price"
            description="Everything shipped in the box or covered by the installed price."
            className="mt-3"
          >
            <RepeatableList
              addLabel="Add item"
              onAdd={() => included.append({ text: "" })}
              emptyLabel="Nothing listed yet. A buyer will assume installation is extra."
              count={included.fields.length}
            >
              {included.fields.map((field, index) => (
                <li key={field.id} className="flex gap-2">
                  <div className="flex-1">
                    <Input
                      aria-label={`Included item ${index + 1}`}
                      {...register(`included.${index}.text`)}
                      aria-invalid={Boolean(errors.included?.[index]?.text)}
                    />
                    {errors.included?.[index]?.text ? (
                      <p className="mt-1.5 text-[12px] text-destructive">
                        {errors.included[index]?.text?.message}
                      </p>
                    ) : null}
                  </div>
                  <RemoveButton
                    label={`Remove item ${index + 1}`}
                    onClick={() => included.remove(index)}
                  />
                </li>
              ))}
            </RepeatableList>
          </Panel>

          <Panel title="Certification marks" className="mt-3">
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              {MARKS.map((mark) => (
                <label
                  key={mark}
                  className="flex cursor-pointer items-center gap-2.5 text-[13.5px]"
                >
                  <Checkbox
                    checked={marks.includes(mark)}
                    onCheckedChange={(checked) =>
                      setValue(
                        "marks",
                        checked ? [...marks, mark] : marks.filter((item) => item !== mark),
                        { shouldDirty: true }
                      )
                    }
                  />
                  {mark}
                </label>
              ))}
            </div>
          </Panel>
        </TabsContent>

        {/* --------------------------------------------------------- media */}
        <TabsContent value="media">
          <Panel
            title="Photograph"
            description="Pick from the media library. Catalogue tiles use a shared duotone treatment, so replacing a photograph changes every card that references it."
          >
            {errors.image ? (
              <p role="alert" className="mb-3 text-[12.5px] text-destructive">
                {errors.image.message}
              </p>
            ) : null}

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {media.map((asset) => {
                const selected = image === asset.image
                return (
                  <button
                    key={asset.id}
                    type="button"
                    onClick={() => setValue("image", asset.image, { shouldDirty: true })}
                    aria-pressed={selected}
                    className={cn(
                      "group/pick overflow-clip rounded-md text-left ring-1 transition-[box-shadow,transform] duration-300 ease-out-expo",
                      selected
                        ? "ring-2 ring-spruce"
                        : "ring-border hover:-translate-y-[2px] hover:shadow-ambient"
                    )}
                  >
                    <span className="relative block aspect-[4/3]">
                      <Image
                        src={resolveImage(asset.image, asset.filename).src}
                        alt={asset.filename}
                        fill
                        sizes="(min-width: 1024px) 20vw, 45vw"
                        placeholder={resolveImage(asset.image, asset.filename).placeholder}
                        blurDataURL={resolveImage(asset.image, asset.filename).blurDataURL}
                        className="object-cover"
                      />
                      {selected ? (
                        <span className="absolute top-2 right-2 grid size-6 place-items-center rounded-sm bg-spruce text-[var(--spruce-ink)]">
                          <Icon icon={CheckmarkCircle02Icon} size={14} />
                        </span>
                      ) : null}
                    </span>
                    <span className="block truncate px-2.5 py-2 font-mono text-[10.5px] text-muted-foreground">
                      {asset.filename}
                    </span>
                  </button>
                )
              })}
            </div>
          </Panel>
        </TabsContent>

        {/* ---------------------------------------------------- publishing */}
        <TabsContent value="publishing">
          <Panel title="Availability">
            <fieldset>
              <legend className="sr-only">Availability</legend>
              <div className="flex flex-col gap-2.5">
                {AVAILABILITY.map((option) => (
                  <label
                    key={option.value}
                    className="flex cursor-pointer items-center gap-2.5 text-[13.5px]"
                  >
                    <input
                      type="radio"
                      value={option.value}
                      {...register("availability")}
                      className="size-4 accent-[var(--spruce)]"
                    />
                    {option.label}
                  </label>
                ))}
              </div>
            </fieldset>
          </Panel>

          <Panel title="Landing page" className="mt-3">
            <label className="flex items-start justify-between gap-6">
              <span>
                <span className="block text-[13.5px] font-medium">
                  Feature on the landing page
                </span>
                <span className="mt-1 block max-w-[52ch] text-[12.5px] text-muted-foreground">
                  Featured lines appear in the horizontal rail under the catalogue grid.
                  Four to six works well; more and the rail stops being a shortlist.
                </span>
              </span>
              <Switch
                checked={featured}
                onCheckedChange={(checked) =>
                  setValue("featured", checked, { shouldDirty: true })
                }
              />
            </label>
          </Panel>
        </TabsContent>
      </Tabs>

      {/* Action bar. Sticky so a long form never hides the save control. */}
      <div
        data-glass
        className="sticky bottom-0 mt-6 flex flex-wrap items-center gap-3 border-t border-border bg-background/90 py-4 backdrop-blur-xl"
      >
        <Button type="submit" variant="spruce" disabled={saveState === "saving"}>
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
          ) : product ? (
            "Save changes"
          ) : (
            "Create line"
          )}
        </Button>

        <Button
          type="button"
          variant="outline"
          onClick={() => reset(toValues(product))}
          disabled={!isDirty || saveState === "saving"}
        >
          Discard
        </Button>

        <p className="text-[12.5px] text-muted-foreground">
          {isDirty ? "Unsaved changes." : "No unsaved changes."}
        </p>
      </div>
    </form>
  )
}

/* -------------------------------------------------------------------------- */

function Panel({
  title,
  description,
  children,
  className,
}: {
  title?: string
  description?: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <section className={cn("rounded-lg bg-card p-5 ring-1 ring-border", className)}>
      {title ? (
        <div className="mb-4">
          <h2 className="font-display text-[14px] font-bold tracking-[-0.015em]">{title}</h2>
          {description ? (
            <p className="mt-1.5 max-w-[68ch] text-[12.5px] leading-relaxed text-muted-foreground">
              {description}
            </p>
          ) : null}
        </div>
      ) : null}
      {children}
    </section>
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
    <div className={cn("flex flex-col gap-2", className)}>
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

const Select = React.forwardRef<
  HTMLSelectElement,
  React.ComponentPropsWithoutRef<"select"> & { invalid?: boolean }
>(function Select({ className, invalid, ...props }, ref) {
  return (
    <select
      ref={ref}
      aria-invalid={invalid}
      className={cn(
        "h-9 w-full rounded-md border border-border bg-input/25 px-3 text-sm",
        "transition-[box-shadow,border-color] outline-none",
        "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30",
        invalid && "border-destructive ring-3 ring-destructive/20",
        className
      )}
      {...props}
    />
  )
})

function RepeatableList({
  children,
  onAdd,
  addLabel,
  emptyLabel,
  count,
}: {
  children: React.ReactNode
  onAdd: () => void
  addLabel: string
  emptyLabel: string
  count: number
}) {
  return (
    <div className="flex flex-col gap-3">
      {count === 0 ? (
        <p className="text-[13px] text-muted-foreground">{emptyLabel}</p>
      ) : (
        <ul className="flex flex-col gap-3">{children}</ul>
      )}
      <Button type="button" variant="outline" size="sm" onClick={onAdd} className="w-fit">
        <Icon icon={PlusSignIcon} size={15} />
        {addLabel}
      </Button>
    </div>
  )
}

function RemoveButton({
  label,
  onClick,
  disabled,
}: {
  label: string
  onClick: () => void
  disabled?: boolean
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="grid size-9 shrink-0 place-items-center self-start rounded-md text-muted-foreground ring-1 ring-border transition-colors duration-300 ease-out-expo hover:bg-destructive/10 hover:text-destructive disabled:pointer-events-none disabled:opacity-35"
    >
      <Icon icon={Delete02Icon} size={16} />
    </button>
  )
}

/**
 * Error summary above the tabs. Without it, a validation failure inside a tab
 * the user is not looking at would silently block the save.
 */
function ErrorSummary({ errors }: { errors: FieldErrors<Values> }) {
  const count = Object.keys(errors).length
  if (count === 0) return null

  return (
    <div
      role="alert"
      className="mb-5 rounded-md bg-destructive/8 p-4 text-[13px] ring-1 ring-destructive/25"
    >
      <p className="font-medium text-destructive">
        {count === 1 ? "One field needs attention" : `${count} fields need attention`}
      </p>
      <p className="mt-1 text-muted-foreground">
        Check every tab. A field on a tab you are not looking at can still block the save.
      </p>
    </div>
  )
}
