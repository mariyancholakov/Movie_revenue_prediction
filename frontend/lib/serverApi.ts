import { API_URL } from './api';

// How long Vercel keeps what it renders. Each rebuild of a page is metered
// (Vercel's free plan pauses every site for 30 days when a limit is passed) and
// wakes the API's host, while the figures change about once a day.
export const LISTS_FOR = 6 * 3600;
export const FILM_FOR = 24 * 3600;

/** One of the API's lists, fetched on the server and kept for `revalidate`
 *  seconds, so a page arrives with its data in it. INTERNAL_API_KEY
 *  (server-only) has the API rate-limit these fetches apart from visitors.
 *  null = the API couldn't be reached; the page's client code asks again. */
export async function fetchList<T>(path: string, revalidate: number): Promise<T | null> {
  const key = process.env.INTERNAL_API_KEY;
  try {
    const res = await fetch(`${API_URL}${path}`, {
      headers: key ? { 'X-Internal-Key': key } : undefined,
      next: { revalidate },
    });
    return res.ok ? ((await res.json()) as T) : null;
  } catch {
    return null;
  }
}

/** The list, or an error when the API couldn't be reached, so that Vercel keeps
 *  the last good copy of the page instead of storing an empty one for hours.
 *  A build and local development carry on without it (the browser asks again). */
export function orKeepLast<T>(list: T | null): T | null {
  const live = process.env.NODE_ENV === 'production' && process.env.NEXT_PHASE !== 'phase-production-build';
  if (list === null && live) throw new Error('The API is unreachable; keeping the last copy of this page.');
  return list;
}
