import { Metadata } from 'next';
import { generatePageMetadata, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = generatePageMetadata(pageMetadata.dram);

export default function DramLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
