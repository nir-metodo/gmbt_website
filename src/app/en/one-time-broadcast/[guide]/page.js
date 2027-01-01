import IntlBroadcastGuide, { guideMetadata, guideParams } from '@/components/OneTimeBroadcast/IntlBroadcastGuide';

export const dynamicParams = false;
export const generateStaticParams = guideParams;

export function generateMetadata({ params }) {
  return guideMetadata('en', params.guide);
}

export default function Route({ params }) {
  return <IntlBroadcastGuide lang="en" slug={params.guide} />;
}
