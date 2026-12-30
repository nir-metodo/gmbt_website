import IntlBlogPost, { intlPostMetadata, intlPostParams } from '@/components/IntlSite/IntlBlogPost';

// /pt/blog/<id>/<slug> - translation of an English guide (see lib/intlSite/blogData.js).
export async function generateStaticParams() {
  return intlPostParams();
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  return intlPostMetadata('pt', id);
}

export default async function Route({ params }) {
  const { id } = await params;
  return <IntlBlogPost lang="pt" id={id} />;
}