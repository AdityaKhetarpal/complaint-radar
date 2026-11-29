// Web app manifest: name, colours and icon used when the site is saved to a phone's home screen
export const dynamic = "force-static";
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Complaint Radar",
    short_name: "Complaints",
    description: "A Databricks lakehouse project on US consumer finance (CFPB) complaints: routing complaints with text classification, finding themes with topic modeling, LLM summaries and a complaints assistant.",
    start_url: "/",
    display: "standalone",
    background_color: "#f3f0e8",
    theme_color: "#171714",
    icons: [{"src": "/icon.svg", "sizes": "any", "type": "image/svg+xml"}, {"src": "/apple-icon.png", "sizes": "180x180", "type": "image/png"}],
  };
}
