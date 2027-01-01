import CountryPage, { countryMetadata } from '@/components/CountrySite/CountryPage';

export const metadata = countryMetadata('saudi-arabia');

export default function Route() {
  return <CountryPage slug="saudi-arabia" />;
}
