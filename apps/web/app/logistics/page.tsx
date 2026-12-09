import type { Metadata } from 'next';
import FreightLandingPage from '../components/logistics/FreightLandingPage';
import { LOGISTICS_PAGE_DATA } from '../content/logistics';
import { createPageMetadata } from '../lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: LOGISTICS_PAGE_DATA.seo.title,
  description: LOGISTICS_PAGE_DATA.seo.description,
  path: LOGISTICS_PAGE_DATA.path,
});

export default function LogisticsPage() {
  return <FreightLandingPage config={LOGISTICS_PAGE_DATA} />;
}
