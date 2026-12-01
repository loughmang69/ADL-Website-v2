import type { MetadataRoute } from "next";
import { SITE } from "@/data/content";

/**
 * Web app manifest (/manifest.webmanifest). Lets Android and Chrome show the
 * ADL monogram and name when someone saves the site to their home screen.
 * The site stays an ordinary website: display "browser", no service worker.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.name,
    short_name: "ADL",
    description:
      "Fremont, CA CPA and business consultant for small business owners across the East Bay.",
    start_url: "/",
    display: "browser",
    background_color: "#EEF3FC",
    theme_color: "#EEF3FC",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
