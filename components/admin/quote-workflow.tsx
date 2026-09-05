"use client"

import * as React from "react"
import { CheckmarkCircle02Icon, Loading03Icon } from "@hugeicons/core-free-icons"

import { Icon } from "@/components/site/icon"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { quoteStatuses, team } from "@/lib/data/admin"
import { cn } from "@/lib/utils"
import type { QuoteRequest, QuoteStatus } from "@/lib/data/types"

/**
 * The actions taken on an enquiry: move its stage, assign an owner, and leave
 * an internal note.
 *
 * State is local for the interface build, so the controls behave correctly
 * before a backend exists. Saving is stubbed with a short delay and shows a
 * real saving and saved state rather than jumping straight to success.
 */
export function QuoteWorkflow({ quote }: { quote: QuoteRequest }) {
  const [status, setStatus] = React.useState<QuoteStatus>(quote.status)
  const [assignee, setAssignee] = React.useState(quote.assignee ?? "")
  const [note, setNote] = React.useState("")
  const [saveState, setSaveState] = React.useState<"idle" | "saving" | "saved">("idle")

  // Clear the confirmation on its own, so the button does not sit reading
  // "Saved" indefinitely.
  React.useEffect(() => {
    if (saveState !== "saved") return
    const timer = setTimeout(() => setSaveState("idle"), 2600)
    return () => clearTimeout(timer)
  }, [saveState])

  async function save() {
    setSaveState("saving")
    await new Promise((resolve) => setTimeout(resolve, 850))
    setSaveState("saved")
    setNote("")
  }

  const dirty =
    status !== quote.status || assignee !== (quote.assignee ?? "") || note.trim().length > 0

  return (
    <section className="rounded-lg bg-card p-5 ring-1 ring-border">
      <h2 className="font-display text-[14px] font-bold tracking-[-0.015em]">
        Move this enquiry on
      </h2>

      <div className="mt-4 flex flex-col gap-5">
        <fieldset>
          <legend className="mb-2 text-[12.5px] font-medium">Stage</legend>
          <div className="flex flex-wrap gap-1.5">
            {quoteStatuses.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setStatus(option.value)}
                aria-pressed={status === option.value}
                className={cn(
                  "rounded-md px-2.5 py-1.5 text-[12.5px] font-medium",
                  "transition-colors duration-300 ease-out-expo",
                  status === option.value
                    ? "bg-[var(--spruce-surface)] text-spruce ring-1 ring-[var(--spruce-hairline)]"
                    : "text-muted-foreground ring-1 ring-border hover:bg-muted hover:text-foreground"
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="flex flex-col gap-2">
          <Label htmlFor="assignee">Owner</Label>
          <select
            id="assignee"
            value={assignee}
            onChange={(event) => setAssignee(event.target.value)}
            className="h-9 w-full max-w-xs rounded-md border border-border bg-input/25 px-3 text-sm transition-[box-shadow,border-color] outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30"
          >
            <option value="">Unassigned</option>
            {team
              .filter((member) => member.role === "Owner" || member.role === "Sales")
              .map((member) => (
                <option key={member.id} value={member.name}>
                  {member.name}
                </option>
              ))}
          </select>
          <p className="text-[12px] text-muted-foreground">
            The owner is who the customer hears from.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="note">Internal note</Label>
          <Textarea
            id="note"
            rows={3}
            value={note}
            onChange={(event) => setNote(event.target.value)}
            placeholder="What was agreed, what is outstanding"
            className="min-h-20 max-w-xl resize-y"
          />
          <p className="text-[12px] text-muted-foreground">
            Visible to the team only. Never sent to the customer.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="spruce"
            onClick={save}
            disabled={!dirty || saveState === "saving"}
          >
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
              "Save changes"
            )}
          </Button>
          {!dirty && saveState === "idle" ? (
            <p className="text-[12.5px] text-muted-foreground">Nothing to save yet.</p>
          ) : null}
        </div>
      </div>
    </section>
  )
}
