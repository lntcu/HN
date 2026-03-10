"use client";

import { useState } from "react";
import { StoryList } from "./StoryList";
import type { HNItem, StoryType } from "@/lib/types/hn";

interface StoryFeedProps {
  initialStories: HNItem[];
  type: StoryType;
  pageSize?: number;
  showRank?: boolean;
}

export function StoryFeed({
  initialStories,
  type,
  pageSize = 30,
  showRank = true,
}: StoryFeedProps) {
  const [stories, setStories] = useState(initialStories);
  const [offset, setOffset] = useState(pageSize);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);

  const handleLoadMore = async () => {
    if (loading || !hasMore) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `/api/stories?type=${type}&offset=${offset}&limit=${pageSize}`
      );

      if (!response.ok) {
        throw new Error("Failed to load more stories");
      }

      const data = await response.json();
      const newStories: HNItem[] = data?.stories ?? [];

      if (newStories.length > 0) {
        setStories((prevStories) => [...prevStories, ...newStories]);
      }

      setOffset((prevOffset) => prevOffset + pageSize);

      if (typeof data?.hasMore === "boolean") {
        setHasMore(data.hasMore);
      } else if (newStories.length === 0) {
        setHasMore(false);
      }
    } catch (err) {
      console.error(err);
      setError("Unable to load more stories. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <StoryList stories={stories} showRank={showRank} />
      <div className="mt-6 flex flex-col items-center gap-2 pb-6">
        {error && <p className="text-sm text-red-600">{error}</p>}
        {hasMore ? (
          <button
            type="button"
            onClick={handleLoadMore}
            disabled={loading}
            className="rounded-md border border-black/15 px-4 py-2 text-sm font-medium text-black transition-colors hover:bg-black/5 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Loading..." : "Load more"}
          </button>
        ) : (
          <p className="text-sm text-black/60">No more stories</p>
        )}
      </div>
    </div>
  );
}
