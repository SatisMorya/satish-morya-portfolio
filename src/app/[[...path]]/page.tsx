import Site from "../../components/Site";
import { routes, projects, profile, gh } from "../../data/content";
export function generateStaticParams() {
  return routes.map((r) => ({ path: r ? r.split("/") : [] }));
}
type Props = { params: Promise<{ path?: string[] }> };
export async function generateMetadata({ params }: Props) {
  const r = (await params).path?.join("/") || "",
    p = projects.find((p) => "projects/" + p.slug === r),
    title = r
      ? (p?.title || r[0].toUpperCase() + r.slice(1)) + " | Satish Morya"
      : "Satish Morya | " + profile.title,
    url =
      (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000") + "/" +
      (r ? r + "/" : "");
  return {
    title,
    description: p?.summary || profile.seo,
    alternates: { canonical: url },
    openGraph: {
      title,
      url,
      images: [
        (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000") + "/icon.svg",
      ],
    },
    robots: { index: !r.startsWith("admin") },
  };
}
export default async function Page({ params }: Props) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Satish Morya",
            sameAs: [gh],
          }),
        }}
      />
      <Site route={(await params).path?.join("/") || ""} />
    </>
  );
}
