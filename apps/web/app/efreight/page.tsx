import type { Metadata } from 'next';
import FreightLandingPage from '../components/logistics/FreightLandingPage';
import { EFREIGHT_PAGE_DATA } from '../content/logistics';
import { createPageMetadata } from '../lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: EFREIGHT_PAGE_DATA.seo.title,
  description: EFREIGHT_PAGE_DATA.seo.description,
  path: EFREIGHT_PAGE_DATA.path,
});

export default function EFreightPage() {
  return <FreightLandingPage config={EFREIGHT_PAGE_DATA} />;
}
