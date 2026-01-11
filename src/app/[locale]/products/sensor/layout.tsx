import { Metadata } from 'next';
import { generatePageMetadata, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = generatePageMetadata(pageMetadata.sensor);

export default function SensorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
