import type { Metadata } from "next"
import { UserAdd01Icon } from "@hugeicons/core-free-icons"

import { AdminHeader } from "@/components/admin/admin-shell"
import { DemoDataNotice } from "@/components/admin/bits"
import { SettingsForm } from "@/components/admin/settings-form"
import { Icon } from "@/components/site/icon"
import { Button } from "@/components/ui/button"
import { formatDateTime, team } from "@/lib/data/admin"
import { company } from "@/lib/site"

export const metadata: Metadata = { title: "Settings" }

export default function AdminSettingsPage() {
  return (
    <>
      <AdminHeader
        title="Settings"
        description="Contact details published on the site, plus who can sign in here."
      />

      <DemoDataNotice />

      <div className="grid gap-3 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <SettingsForm
          defaults={{
            email: company.email,
            phonePrimary: company.phones[0],
            phoneSecondary: company.phones[1],
            addressLine: company.address.line,
            city: company.address.city,
            hours: company.hours,
            mapUrl: company.address.mapUrl,
          }}
        />

        <section className="rounded-lg bg-card ring-1 ring-border">
          <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-3.5">
            <h2 className="font-display text-[14px] font-bold tracking-[-0.015em]">Team</h2>
            <Button variant="outline" size="sm">
              <Icon icon={UserAdd01Icon} size={15} />
              Invite
            </Button>
          </div>

          <ul>
            {team.map((member) => (
              <li
                key={member.id}
                className="flex items-center gap-3 border-b border-border/60 px-5 py-3 last:border-b-0"
              >
                <span
                  aria-hidden
                  className="grid size-8 shrink-0 place-items-center rounded-full bg-muted font-display text-[11px] font-bold"
                >
                  {member.name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13.5px] font-medium">
                    {member.name}
                  </span>
                  <span className="block truncate text-[11.5px] text-muted-foreground">
                    {member.email}
                  </span>
                </span>
                <span className="hidden shrink-0 text-right text-[11px] text-muted-foreground sm:block">
                  <span className="block">{member.role}</span>
                  <span className="block">
                    Active {formatDateTime(member.lastActiveAt)}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  )
}
