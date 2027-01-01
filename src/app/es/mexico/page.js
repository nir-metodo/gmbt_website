import CountryPage, { countryMetadata } from '@/components/CountrySite/CountryPage';

export const metadata = countryMetadata('mexico');

export default function Route() {
  return <CountryPage slug="mexico" />;
}
