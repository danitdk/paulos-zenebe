"use client"

import { useRouter } from "next/navigation"

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { commodities } from "@/lib/data/commodities"
import { products } from "@/lib/data/catalog"
import { quotes } from "@/lib/data/admin"

/**
 * Command palette, opened with the search field or Cmd/Ctrl+K.
 *
 * Searching one flat list across enquiries, equipment and commodities is the
 * point: a sales conversation starts with a reference number or a model name,
 * not with a section of the navigation.
 */
export function CommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const router = useRouter()

  function go(href: string) {
    onOpenChange(false)
    router.push(href)
  }

  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Search"
      description="Find an enquiry, a piece of equipment or a commodity."
    >
      <CommandInput placeholder="Reference, model, crop or page" />
      <CommandList>
        <CommandEmpty>
          <span className="text-[13px]">
            Nothing matches. Try a reference like PZ-2026, a brand, or a crop name.
          </span>
        </CommandEmpty>

        <CommandGroup heading="Go to">
          <CommandItem onClick={() => go("/admin")}>Dashboard</CommandItem>
          <CommandItem onClick={() => go("/admin/quotes")}>Enquiries</CommandItem>
          <CommandItem onClick={() => go("/admin/products")}>Equipment</CommandItem>
          <CommandItem onClick={() => go("/admin/products/new")}>
            New equipment line
          </CommandItem>
          <CommandItem onClick={() => go("/admin/media")}>Media library</CommandItem>
          <CommandItem onClick={() => go("/admin/settings")}>Settings</CommandItem>
        </CommandGroup>

        <CommandGroup heading="Enquiries">
          {quotes.slice(0, 6).map((quote) => (
            <CommandItem
              key={quote.id}
              onClick={() => go(`/admin/quotes/${quote.id}`)}
              // Keywords let a reference, an organisation or a contact name all
              // find the same row.
              keywords={[quote.reference, quote.organisation, quote.contactName]}
            >
              <span data-numeric className="text-muted-foreground">
                {quote.reference}
              </span>
              <span className="truncate">{quote.organisation}</span>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandGroup heading="Equipment">
          {products.slice(0, 8).map((product) => (
            <CommandItem
              key={product.slug}
              onClick={() => go(`/admin/products/${product.slug}`)}
              keywords={[product.brand, product.model, product.category]}
            >
              <span className="truncate">{product.name}</span>
              <span className="ml-auto shrink-0 font-mono text-[11px] text-muted-foreground">
                {product.model}
              </span>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandGroup heading="Commodities">
          {commodities.slice(0, 6).map((commodity) => (
            <CommandItem
              key={commodity.slug}
              onClick={() => go("/admin/commodities")}
              keywords={[commodity.tradeName, commodity.group, commodity.origin]}
            >
              <span className="truncate">{commodity.name}</span>
              <span className="ml-auto shrink-0 text-[11px] text-muted-foreground">
                {commodity.group}
              </span>
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  )
}
