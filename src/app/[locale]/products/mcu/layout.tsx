import { Metadata } from 'next';
import { generatePageMetadata, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = generatePageMetadata(pageMetadata.mcu);

export default function McuLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
