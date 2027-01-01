import IntlBroadcastPage, { broadcastMetadata } from '@/components/OneTimeBroadcast/IntlBroadcastPage';

export const metadata = broadcastMetadata('en');

export default function Route() {
  return <IntlBroadcastPage lang="en" />;
}
