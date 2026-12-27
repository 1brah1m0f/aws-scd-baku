import Rules from '@/components/Rules';
import { rulesMeta } from '@/lib/meta';

export const metadata = rulesMeta('en');
export default function Page() {
  return <Rules lang="en" />;
}
