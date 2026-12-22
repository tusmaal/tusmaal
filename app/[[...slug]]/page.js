import ClientApp from '../client';
import PublicPage from '../PublicPage';
import { fullTitle, seoForPath } from '../../ui/config/seoPages';

export const dynamic = 'force-dynamic';

function pathFromParams(params) {
  const slug = params?.slug;
  return Array.isArray(slug) && slug.length ? `/${slug.join('/')}` : '/';
}

export async function generateMetadata({ params }) {
  const path = pathFromParams(await params);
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

export default async function Page({ params }) {
  const path = pathFromParams(await params);
  return (
    <ClientApp>
      <PublicPage path={path} />
    </ClientApp>
  );
}
