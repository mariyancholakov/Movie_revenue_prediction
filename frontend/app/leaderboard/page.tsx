import { LeaderboardClient, type LeaderboardEntry } from './LeaderboardClient';
import { fetchList, LISTS_FOR, orKeepLast } from '@/lib/serverApi';

export default async function LeaderboardPage() {
  const ranked = orKeepLast(await fetchList<LeaderboardEntry[]>('/api/leaderboard', LISTS_FOR));
  return <LeaderboardClient initial={{ ranked }} />;
}
