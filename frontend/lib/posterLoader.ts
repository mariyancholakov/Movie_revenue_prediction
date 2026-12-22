'use client';

// Posters come straight from TMDB's own image servers, in the sizes TMDB
// already makes, instead of through Vercel's image optimizer: the free plan
// allows 5,000 optimized images a month, and every poster used to cost one per
// width. The widths match images.imageSizes and deviceSizes in next.config.ts.
const TMDB = /^(https:\/\/image\.tmdb\.org\/t\/p\/)w\d+(\/.+)$/;
const WIDTHS = [92, 154, 185, 342, 500, 780];

export default function posterLoader({ src, width }: { src: string; width: number; quality?: number }) {
  const poster = TMDB.exec(src);
  if (!poster) return src;
  const size = WIDTHS.find(w => w >= width) ?? WIDTHS[WIDTHS.length - 1];
  return `${poster[1]}w${size}${poster[2]}`;
}
