# Photography

Every image in `public/img` is a placeholder, and every one of them needs to be
replaced before launch. This file records where each came from, what was done to
it, and what should replace it.

## Where these came from

Openly licensed photography, sourced through the [Openverse](https://openverse.org)
API and [Wikimedia Commons](https://commons.wikimedia.org). Candidates were
downloaded, reviewed on contact sheets, and cut down to the set below. Anything
carrying a stock-agency watermark, anything that was a painting or an engraving
rather than a photograph, and anything showing military subjects was rejected.

Licences are per-file and were not individually cleared for commercial use.
**Treat the whole set as unlicensed for production.** They exist so the layout
can be judged with real photographs in it rather than grey boxes.

## What was done to them

The sources are a mixed bag: different cameras, decades, white balances and
subject quality. Two treatments were applied to make them read as one
commissioned set rather than a stock salad. Both are in
`scratchpad/fix-assets.sh` if they need to be re-run.

**Editorial grade.** Saturation eased to 78 percent, a gentle sigmoidal contrast
curve, and an 11 percent olive colourise toward the brand palette. Applied to
the hero, the division panels, the commodities and the trade photography.

**Spruce duotone.** Greyscale, auto-levelled, then mapped onto a four-stop
spruce ramp. Applied to the six catalogue tiles. This is what makes six
unrelated equipment photographs read as one catalogue system, and it is the
reason the tiles look deliberate at all.

**Graphite duotone.** The same technique on a neutral ramp, applied to three
frames whose native hue fought the single-accent lock: a blue-hour port, a
laboratory with a bright blue floor, and a red examination couch.

## Replacement checklist

Priority order. The first two matter most, because they carry the page.

| Slot | File | Needs | Notes |
|---|---|---|---|
| Hero, main plate | `hero-theatre.webp` | Real photograph of an installed theatre or ICU | Ideally a site the company actually equipped. 1920x1280 or larger, landscape. |
| Hero, inset plate | `division-agri.webp` | Ethiopian field or harvest, landscape | Current frame is authentic but low resolution. 1400x1120. |
| Catalogue tiles, all six | `cat-*.webp` | Manufacturer product photography | Aeonmed, Urit, Dawei, Folee and B&E all publish product shots to distributors. Portrait, 1200x1500. Re-apply the spruce duotone so the set stays coherent. |
| Product cards | reuse the category tiles | Per-product shots | Each of the 26 lines should get its own frame eventually. Until then the category tile is a reasonable stand-in. |
| Import panel | `division-medical.webp` | A company engineer at work | A real service visit would carry far more weight than stock. 1600x1100. |
| Export panel | `harvest.webp` | Company sourcing or inspection | 1600x1000. |
| Commodities | `oilseeds-*.webp`, `pulses-*.webp`, `spices-*.webp` | Macro shots of actual shipped lots | Photograph the real graded product. These are the easiest to shoot in-house and the most convincing. |
| Process sequence | `cleanroom`, `warehouse-store`, `logistics-port`, `service-lab`, `cat-lifesupport` | Five frames matching the five stages | 1600x1000. |
| About | `warehouse-grain.webp` | The company's own warehouse | 1600x1000, 16:7 crop. |
| Sign in | `warehouse-grain.webp` | Any brand photograph | Internal screen, lowest priority. |

## Adding an image

1. Drop the file in `public/img`.
2. Import it in `lib/images.ts` and add it to the `images` map.
3. Write its alt text in the `imageAlt` map in the same file. Describe what is in
   frame, not what the section is about.
4. Reference it by key from the data modules. Nothing outside `lib/images.ts`
   should contain an image path.

Static imports are what let every photograph on the site use
`placeholder="blur"` without a hand-written base64 string, so keep new images
going through the registry rather than referencing `/img/...` directly.
