import { NextResponse } from "next/server";
import { fetchItems, fetchStoryIds } from "@/lib/api/hn";
import type { HNItem, StoryType } from "@/lib/types/hn";

const VALID_TYPES: StoryType[] = ["top", "new", "best", "ask", "show", "job"];
const DEFAULT_LIMIT = 30;
const MAX_LIMIT = 100;

function parseNumber(value: string | null, fallback: number) {
  const parsed = Number.parseInt(value || "", 10);
  if (Number.isNaN(parsed)) {
    return fallback;
  }

  return parsed;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const type = searchParams.get("type") as StoryType | null;

  if (!type || !VALID_TYPES.includes(type)) {
    return NextResponse.json(
      { error: "Invalid or missing story type" },
      { status: 400 }
    );
  }

  const rawLimit = parseNumber(searchParams.get("limit"), DEFAULT_LIMIT);
  const rawOffset = parseNumber(searchParams.get("offset"), 0);

  const limit = Math.min(Math.max(rawLimit, 1), MAX_LIMIT);
  const offset = Math.max(rawOffset, 0);

  const ids = await fetchStoryIds(type);
  const selectedIds = ids.slice(offset, offset + limit);
  const items = await fetchItems(selectedIds);
  const stories = items.filter(
    (item): item is HNItem => item !== null && !item.deleted && !item.dead
  );

  const hasMore = offset + limit < ids.length;

  return NextResponse.json({ stories, hasMore });
}
