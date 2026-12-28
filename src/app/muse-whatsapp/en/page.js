import MuseWhatsApp from '@/components/MuseWhatsApp/MuseWhatsApp';
import { museMetadata, museSchemaJson } from '@/components/MuseWhatsApp/museSchema';

// English version of /muse-whatsapp/ (pinned English, like /privacy/en/).
export const metadata = museMetadata('en');

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: museSchemaJson('en') }} />
      <MuseWhatsApp lang="en" />
    </>
  );
}
