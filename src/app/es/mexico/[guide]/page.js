import { notFound } from 'next/navigation';
import GuidePage, { guideMetadata, guideSlugs } from '@/components/CountrySite/GuidePage';

export const dynamicParams = false;

export function generateStaticParams() {
  return guideSlugs('mexico').map((guide) => ({ guide }));
}

export function generateMetadata({ params }) {
  return guideMetadata('mexico', params.guide);
}

export default function Route({ params }) {
  if (!guideSlugs('mexico').includes(params.guide)) notFound();
  return <GuidePage market="mexico" slug={params.guide} />;
}
