import type { MetadataRoute } from "next"

/**
 * The admin and the sign-in screen are internal surfaces and must never be
 * indexed. This is a crawler instruction, not access control: it keeps the
 * admin out of search results, and does nothing to stop anyone who has the URL.
 * Real protection has to be server-side, and is a prerequisite for putting this
 * on a public domain.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/admin/", "/login"],
    },
  }
}
