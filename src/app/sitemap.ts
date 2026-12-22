import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { tours } from "@/data/tours";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/tours", "/stay", "/about", "/contact", "/privacy", "/terms"];
  return [
    ...pages.map((p) => ({ url: `${SITE_URL}${p}` })),
    ...tours.map((t) => ({ url: `${SITE_URL}/tours/${t.slug}` })),
  ];
}
