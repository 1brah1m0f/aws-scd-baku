import type { Metadata } from 'next';
import Rules from '@/components/sections/Rules';
import { T } from '@/lib/text';

export const metadata: Metadata = { title: T.rules.title, alternates: { canonical: '/rules' } };

export default function Page() {
  return <Rules />;
}
