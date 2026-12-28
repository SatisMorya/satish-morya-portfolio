import { routes } from "../data/content";
export const dynamic = "force-static";
export default function sitemap() {
  return routes
    .filter((r) => !r.startsWith("admin") && r !== "projects/view")
    .map((r) => ({
      url:
        (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000") + "/" +
        (r ? r + "/" : ""),
    }));
}
