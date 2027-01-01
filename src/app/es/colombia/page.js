import CountryPage, { countryMetadata } from '@/components/CountrySite/CountryPage';

export const metadata = countryMetadata('colombia');

export default function Route() {
  return <CountryPage slug="colombia" />;
}
