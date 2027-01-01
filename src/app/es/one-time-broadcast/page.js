import IntlBroadcastPage, { broadcastMetadata } from '@/components/OneTimeBroadcast/IntlBroadcastPage';

export const metadata = broadcastMetadata('es');

export default function Route() {
  return <IntlBroadcastPage lang="es" />;
}
