import Rules from '@/components/Rules';
import { rulesMeta } from '@/lib/meta';

export const metadata = rulesMeta('az');
export default function Page() {
  return <Rules lang="az" />;
}
