import ClientApp from '../client';
import { fullTitle, seoForPath } from '../../ui/config/seoPages';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const resolved = await params;
  const slug = resolved?.slug;
  const path = Array.isArray(slug) && slug.length ? `/${slug.join('/')}` : '/';
  const page = seoForPath(path);
  const title = fullTitle(page);

  return {
    title: page.absoluteTitle ? { absolute: title } : page.title,
    description: page.description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description: page.description,
      url: path,
    },
    twitter: {
      title,
      description: page.description,
    },
    robots: page.noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}

export default function Page() {
  return <ClientApp />;
}
