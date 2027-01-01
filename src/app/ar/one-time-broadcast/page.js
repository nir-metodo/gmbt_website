import IntlBroadcastPage, { broadcastMetadata } from '@/components/OneTimeBroadcast/IntlBroadcastPage';

export const metadata = broadcastMetadata('ar');

export default function Route() {
  return <IntlBroadcastPage lang="ar" />;
}
