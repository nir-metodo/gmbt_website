'use client';
import { useEffect } from 'react';
import { trackFunnel } from '@/lib/track';
import { pageGroupFromPath, pageIdFromPath } from '@/lib/enSite/site';

/**
 * Fires one `marketing_page_view` funnel event per page of the English site. Mounted by <EnPage> on every /en/** page.
 * (The shared PageViewTracker that reports `seo_page_view` on the MCP / developer pages is not touched.)
 */
export default function EnPageView({ path }) {
  useEffect(() => {
    trackFunnel('marketing_page_view', {
      page_language: 'en',
      page_group: pageGroupFromPath(path),
      page_id: pageIdFromPath(path),
    });
  }, [path]);
  return null;
}
