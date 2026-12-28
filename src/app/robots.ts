export const dynamic = "force-static";
export default function robots() {
  const origin = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return { rules: { userAgent: "*", disallow: "/admin/" }, sitemap: origin + "/sitemap.xml" };
}
