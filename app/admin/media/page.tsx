import type { Metadata } from "next"
import Image from "next/image"
import { Upload04Icon } from "@hugeicons/core-free-icons"

import { AdminHeader } from "@/components/admin/admin-shell"
import { DemoDataNotice } from "@/components/admin/bits"
import { Icon } from "@/components/site/icon"
import { Button } from "@/components/ui/button"
import { formatBytes, formatDate, media } from "@/lib/data/admin"
import { resolveImage } from "@/lib/images"

export const metadata: Metadata = { title: "Media" }

/**
 * Media library.
 *
 * The important column is "used in": deleting a photograph that three product
 * cards reference is the mistake this screen exists to prevent, so the usage
 * count sits on the tile rather than behind a click.
 */
export default function AdminMediaPage() {
  const totalBytes = media.reduce((total, asset) => total + asset.bytes, 0)

  return (
    <>
      <AdminHeader
        title="Media"
        description="Photographs used across the site. All of them share one grade, so a replacement should be treated the same way before it is uploaded."
      >
        <Button variant="spruce" size="sm">
          <Icon icon={Upload04Icon} size={15} />
          Upload
        </Button>
      </AdminHeader>

      <DemoDataNotice />

      <p className="mb-4 text-[12.5px] text-muted-foreground">
        <span data-numeric className="text-foreground">
          {media.length}
        </span>{" "}
        files,{" "}
        <span data-numeric className="text-foreground">
          {formatBytes(totalBytes)}
        </span>{" "}
        total
      </p>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {media.map((asset) => {
          const resolved = resolveImage(asset.image, asset.filename)
          return (
            <figure
              key={asset.id}
              className="group/asset flex flex-col overflow-clip rounded-lg bg-card ring-1 ring-border transition-[transform,box-shadow] duration-500 ease-spatial hover:-translate-y-[2px] hover:shadow-ambient"
            >
              <div className="relative aspect-[4/3] bg-muted">
                <Image
                  src={resolved.src}
                  alt={asset.filename}
                  fill
                  sizes="(min-width: 1280px) 22vw, (min-width: 640px) 45vw, 100vw"
                  placeholder={resolved.placeholder}
                  blurDataURL={resolved.blurDataURL}
                  className="object-cover"
                />
              </div>

            <figcaption className="flex flex-1 flex-col gap-2 p-3.5">
              <p className="truncate font-mono text-[11.5px]">{asset.filename}</p>

              <dl className="flex flex-col gap-0.5 text-[11.5px] text-muted-foreground">
                <div className="flex justify-between gap-2">
                  <dt>Dimensions</dt>
                  <dd data-numeric>
                    {asset.widthPx} x {asset.heightPx}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt>Size</dt>
                  <dd data-numeric>{formatBytes(asset.bytes)}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt>Uploaded</dt>
                  <dd>{formatDate(asset.uploadedAt)}</dd>
                </div>
              </dl>

              <div className="mt-auto pt-1">
                <p className="mb-1.5 text-[10.5px] tracking-[0.06em] text-muted-foreground uppercase">
                  Used in
                </p>
                <ul className="flex flex-wrap gap-1">
                  {asset.usedIn.map((use) => (
                    <li
                      key={use}
                      className="rounded-sm bg-muted px-1.5 py-0.5 text-[10.5px] text-muted-foreground"
                    >
                      {use}
                    </li>
                  ))}
                </ul>
              </div>
            </figcaption>
          </figure>
          )
        })}
      </div>
    </>
  )
}
