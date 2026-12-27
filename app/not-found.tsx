import type { Metadata } from 'next';
import Lost from '@/components/sections/Lost';
import { T } from '@/lib/text';

export const metadata: Metadata = { title: T.lost.title };

export default function NotFound() {
  return <Lost />;
}
