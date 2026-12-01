import type { MetadataRoute } from "next";
import { publicPath } from "@/lib/public-path";
import { site } from "@/config/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.name,
    description: site.description,
    start_url: publicPath("/"),
    display: "standalone",
    background_color: "#141414",
    theme_color: "#141414",
    icons: [{ src: publicPath("/icon.svg"), sizes: "any", type: "image/svg+xml" }],
  };
}
