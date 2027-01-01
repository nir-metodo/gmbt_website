import CountryPage, { countryMetadata } from '@/components/CountrySite/CountryPage';

export const metadata = countryMetadata('south-africa');

export default function Route() {
  return <CountryPage slug="south-africa" />;
}
