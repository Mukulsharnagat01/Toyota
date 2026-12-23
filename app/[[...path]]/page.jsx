import AppRouter from "../../src/app/router";
import { SITE_URL } from "../../src/config/site";
import { resolveSeo } from "../../src/seo/seoConfig";
import { notFound } from "next/navigation";

function pathnameFromSegments(path = []) {
  return path.length ? `/${path.join("/")}` : "/";
}

export async function generateMetadata({ params }) {
  const { path = [] } = await params;
  const pathname = pathnameFromSegments(path);
  const seo = resolveSeo(pathname);
  const canonical = seo.canonicalPath
    ? new URL(seo.canonicalPath, SITE_URL).toString()
    : undefined;
  const image = seo.ogImage
    ? [{ url: seo.ogImage, alt: seo.ogImageAlt || seo.title }]
    : undefined;

  return {
    title: seo.title,
    description: seo.description,
    ...(canonical ? { alternates: { canonical } } : {}),
    robots: seo.robots || { index: !seo.noindex, follow: true },
    openGraph: {
      title: seo.ogTitle || seo.title,
      description: seo.ogDescription || seo.description,
      siteName: "Toyota Chemical Industries",
      locale: "en_IN",
      type: seo.ogType || "website",
      ...(canonical ? { url: canonical } : {}),
      ...(image ? { images: image } : {}),
      ...(seo.publishedTime ? { publishedTime: seo.publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: seo.twitter?.title || seo.ogTitle || seo.title,
      description: seo.twitter?.description || seo.ogDescription || seo.description,
      ...(image ? { images: image.map(({ url }) => url) } : {}),
    },
  };
}

export default async function Page({ params }) {
  const { path = [] } = await params;
  const pathname = pathnameFromSegments(path);
  const seo = resolveSeo(pathname);

  if (!seo.canonicalPath) {
    notFound();
  }

  return <AppRouter pathname={pathname} />;
}
