import type { TikTokExport } from "@/types";

interface ParsedData {
  watchCount: number;
  likeCount: number;
  searchTerms: string[];
  topHashtags: string[];
  topCreators: string[];
}

export function parseTikTokExport(data: TikTokExport): ParsedData {
  const activity = data.Activity;

  // Watch history
  const watchHistory = activity["Video Browsing History"]?.VideoList ?? [];
  const watchCount = watchHistory.length;

  // Likes
  const likeList = activity["Like List"]?.ItemFavoriteList ?? [];
  const likeCount = likeList.length;

  // Search terms
  const searchHistory = activity["Search History"]?.SearchList ?? [];
  const searchTerms = [
    ...new Set(searchHistory.map((s) => s.SearchTerm).filter(Boolean)),
  ];

  // Extract creators from video URLs
  const allVideoUrls = [
    ...watchHistory.map((v) => v.VideoLink),
    ...likeList.map((v) => v.VideoLink),
  ];

  const creatorCounts = new Map<string, number>();
  for (const url of allVideoUrls) {
    const creator = extractCreatorFromUrl(url);
    if (creator) {
      creatorCounts.set(creator, (creatorCounts.get(creator) ?? 0) + 1);
    }
  }

  const topCreators = [...creatorCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 20)
    .map(([creator]) => creator);

  // Extract hashtags from search terms
  const hashtagCounts = new Map<string, number>();
  for (const term of searchTerms) {
    const tags = term.match(/#\w+/g);
    if (tags) {
      for (const tag of tags) {
        const clean = tag.slice(1).toLowerCase();
        hashtagCounts.set(clean, (hashtagCounts.get(clean) ?? 0) + 1);
      }
    }
  }

  const topHashtags = [...hashtagCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 20)
    .map(([tag]) => tag);

  return {
    watchCount,
    likeCount,
    searchTerms: searchTerms.slice(0, 50),
    topHashtags,
    topCreators,
  };
}

function extractCreatorFromUrl(url: string): string | null {
  try {
    // TikTok URLs: https://www.tiktok.com/@username/video/1234567890
    const match = url.match(/tiktok\.com\/@([^/]+)/);
    return match ? `@${match[1]}` : null;
  } catch {
    return null;
  }
}
