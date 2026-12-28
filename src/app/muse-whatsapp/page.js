import MuseWhatsApp from '@/components/MuseWhatsApp/MuseWhatsApp';
import { museMetadata, museSchemaJson } from '@/components/MuseWhatsApp/museSchema';

// Marketing page for business owners (Hebrew first, follows the site language switch).
// The technical / developer page for Muse stays at /whatsapp-mcp/muse/ and is linked both ways.
export const metadata = museMetadata('he');

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: museSchemaJson('he') }} />
      <MuseWhatsApp />
    </>
  );
}
