import IntlBroadcastGuide, { guideMetadata, guideParams } from '@/components/OneTimeBroadcast/IntlBroadcastGuide';

export const dynamicParams = false;
export const generateStaticParams = guideParams;

export function generateMetadata({ params }) {
  return guideMetadata('es', params.guide);
}

export default function Route({ params }) {
  return <IntlBroadcastGuide lang="es" slug={params.guide} />;
}
