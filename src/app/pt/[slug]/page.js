import { notFound } from 'next/navigation';
import IntlSolutionPage, { intlSolutionMetadata, SOLUTION_SLUGS } from '@/components/IntlSite/IntlSolutionPage';

// /pt/<solution page> - translation of the English solution pages of lib/enPages.js (see lib/intlSite/solutions.js).
export const dynamicParams = false;

export function generateStaticParams() {
  return SOLUTION_SLUGS.map((slug) => ({ slug }));
}

export function generateMetadata({ params }) {
  return SOLUTION_SLUGS.includes(params.slug) ? intlSolutionMetadata('pt', params.slug) : {};
}

export default function Route({ params }) {
  if (!SOLUTION_SLUGS.includes(params.slug)) notFound();
  return <IntlSolutionPage lang="pt" slug={params.slug} />;
}
