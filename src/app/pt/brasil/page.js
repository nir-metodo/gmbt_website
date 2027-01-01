import CountryPage, { countryMetadata } from '@/components/CountrySite/CountryPage';

export const metadata = countryMetadata('brasil');

export default function Route() {
  return <CountryPage slug="brasil" />;
}
