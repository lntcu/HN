import { NextResponse } from "next/server";
import type { HNItem } from "@/lib/types/hn";

type AlgoliaHit = {
  objectID: string;
  title?: string;
  story_title?: string;
  url?: string;
  story_url?: string;
  created_at_i?: number;
  points?: number;
  num_comments?: number;
  author?: string;
};

const SEARCH_ENDPOINT = "https://hn.algolia.com/api/v1/search_by_date";
const DEFAULT_PAGE_SIZE = 20;
const MAX_PAGE_SIZE = 50;

function parseNumber(value: string | null, fallback: number) {
  const parsed = Number.parseInt(value || "", 10);
  if (Number.isNaN(parsed)) {
    return fallback;
  }
  return parsed;
}

function mapHitToStory(hit: AlgoliaHit): HNItem {
  return {
    id: Number.parseInt(hit.objectID, 10),
    title: hit.title ?? hit.story_title ?? "Untitled",
    url: hit.url ?? hit.story_url ?? undefined,
    time: hit.created_at_i ?? Math.floor(Date.now() / 1000),
    score: hit.points ?? undefined,
    descendants: hit.num_comments ?? undefined,
    by: hit.author ?? undefined,
  };
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.trim();

  if (!query) {
    return NextResponse.json(
      { error: "Missing search query", stories: [] },
      { status: 400 }
    );
  }

  const page = Math.max(parseNumber(searchParams.get("page"), 0), 0);
  const hitsPerPage = Math.min(
    Math.max(parseNumber(searchParams.get("hitsPerPage"), DEFAULT_PAGE_SIZE), 1),
    MAX_PAGE_SIZE
  );

  const url = `${SEARCH_ENDPOINT}?query=${encodeURIComponent(
    query
  )}&tags=story&page=${page}&hitsPerPage=${hitsPerPage}`;

  try {
    const response = await fetch(url, { cache: "no-store" });

    if (!response.ok) {
      throw new Error(`Search request failed with status ${response.status}`);
    }

    const data = await response.json();
    const stories: HNItem[] = Array.isArray(data?.hits)
      ? data.hits.map(mapHitToStory)
      : [];

    const hasMore =
      typeof data?.page === "number" &&
      typeof data?.nbPages === "number" &&
      data.page + 1 < data.nbPages;

    return NextResponse.json({
      stories,
      page: data?.page ?? page,
      hasMore,
      total: data?.nbHits ?? stories.length,
    });
  } catch (error) {
    console.error("Error searching stories:", error);
    return NextResponse.json(
      { error: "Unable to search stories right now" },
      { status: 500 }
    );
  }
}
