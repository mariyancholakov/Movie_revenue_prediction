import { FinishedClient, type FinishedEntry } from './FinishedClient';
import { fetchList, LISTS_FOR, orKeepLast } from '@/lib/serverApi';

export default async function FinishedPage() {
  return <FinishedClient initial={orKeepLast(await fetchList<FinishedEntry[]>('/api/finished', LISTS_FOR))} />;
}
