import { Metadata } from 'next';
import { generatePageMetadata, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = generatePageMetadata(pageMetadata.flash);

export default function FlashLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
