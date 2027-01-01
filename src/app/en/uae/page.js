import CountryPage, { countryMetadata } from '@/components/CountrySite/CountryPage';

export const metadata = countryMetadata('uae');

export default function Route() {
  return <CountryPage slug="uae" />;
}
