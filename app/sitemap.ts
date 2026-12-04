// Every public page (docs/site-conventions.md §6, in Pilot Light): Pilot Light
// reads them as Lena's knowledge. The API is left out.

import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
import { projects } from "@/lib/work";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/services",
    "/pilot-light",
    "/about",
    "/portfolio",
    ...projects.map((p) => `/portfolio/${p.id}`),
    "/reviews",
    "/faq",
    "/contact",
    "/privacy",
    "/terms",
    "/client-data-agreement",
  ].map((path) => ({ url: `${siteUrl}${path}` }));
}
