// sitemap.xml: every page of the site, so search engines can find them all
export const dynamic = "force-static";
import type { MetadataRoute } from "next";

const SITE = "https://cfpb-complaint-radar.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/ask",
    "/routing",
    "/themes",
    "/companies",
    "/assistant",
    "/method",
  ];
  return paths.map((path) => ({ url: `${SITE}${path === "/" ? "" : path}`, changeFrequency: "monthly", priority: path === "/" ? 1 : 0.7 }));
}
