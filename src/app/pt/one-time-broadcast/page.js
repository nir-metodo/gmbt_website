import IntlBroadcastPage, { broadcastMetadata } from '@/components/OneTimeBroadcast/IntlBroadcastPage';

export const metadata = broadcastMetadata('pt');

export default function Route() {
  return <IntlBroadcastPage lang="pt" />;
}
