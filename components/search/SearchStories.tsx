"use client";

import type { FormEvent } from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { HNItem } from "@/lib/types/hn";
import { StoryList } from "@/components/story/StoryList";

const PAGE_SIZE = 20;

interface SearchStoriesProps {
  initialQuery?: string | null;
}

export function SearchStories({ initialQuery }: SearchStoriesProps) {
  const [query, setQuery] = useState(initialQuery ?? "");
  const [stories, setStories] = useState<HNItem[]>([]);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const router = useRouter();
  const lastFetchedQuery = useRef<string | null>(null);

  const runSearch = useCallback(
    async (term: string, pageNumber: number, replaceResults: boolean) => {
      const trimmed = term.trim();
      if (!trimmed) {
        setError("Enter a search term");
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const response = await fetch(
          `/api/search?q=${encodeURIComponent(
            trimmed,
          )}&page=${pageNumber}&hitsPerPage=${PAGE_SIZE}`,
        );

        if (!response.ok) {
          throw new Error("Search request failed");
        }

        const data = await response.json();
        const newStories: HNItem[] = data?.stories ?? [];

        setStories((prev) =>
          replaceResults ? newStories : [...prev, ...newStories],
        );
        setHasMore(Boolean(data?.hasMore));
        setPage(data?.page ?? pageNumber);
        setHasSearched(true);
        lastFetchedQuery.current = trimmed;
      } catch (err) {
        console.error(err);
        setError("Search failed. Please try again.");
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  useEffect(() => {
    const trimmed = initialQuery?.trim() ?? "";
    setQuery(initialQuery ?? "");

    if (!trimmed) {
      setStories([]);
      setHasMore(false);
      setHasSearched(false);
      setPage(0);
      lastFetchedQuery.current = null;
      return;
    }

    if (trimmed !== lastFetchedQuery.current) {
      setPage(0);
      runSearch(trimmed, 0, true);
    }
  }, [initialQuery, runSearch]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();

    const trimmed = query.trim();

    if (!trimmed) {
      setError("Enter a search term");
      setStories([]);
      setHasMore(false);
      setHasSearched(false);
      return;
    }

    router.replace(`/search?q=${encodeURIComponent(trimmed)}`, {
      scroll: false,
    });
    runSearch(trimmed, 0, true);
  };

  const handleLoadMore = () => {
    if (loading || !hasMore) return;
    runSearch(query, page + 1, false);
  };

  return (
    <section className="py-5 w-full">
      <form
        onSubmit={handleSubmit}
        className="flex justify-between gap-3 border-b border-black/10 pb-1 w-full mx-4"
      >
        <div className="flex gap-10">
          <label className="text-xs font-medium text-black/60" htmlFor="search">
            Search
          </label>
          <input
            id="search"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setError(null);
            }}
            placeholder="Search by title or URL"
            className="w-full text-xs font-medium text-black placeholder:text-black rounded-lg px-1 focus:outline-none"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="text-xs font-medium"
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      {hasSearched && !loading && stories.length === 0 && !error && (
        <p className="mt-4 text-sm text-black/60">No results found.</p>
      )}

      {stories.length > 0 && (
        <div className="mt-5">
          <StoryList stories={stories} showRank={true} />
          <div className="">
            {hasMore ? (
              <button
                type="button"
                onClick={handleLoadMore}
                disabled={loading}
                className=" text-xs px-4 font-medium text-black transition-colors disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Loading..." : "Load more"}
              </button>
            ) : (
              <p className="text-sm text-black/60">No more results</p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
