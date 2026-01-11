import { Metadata } from 'next';
import { generatePageMetadata, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = generatePageMetadata(pageMetadata.chips);

export default function ChipsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
