import Link from "next/link";
import type { HNItem } from "@/lib/types/hn";
import { getDomain } from "@/lib/utils/format";
import { TimeAgo } from "@/components/ui/TimeAgo";

interface StoryItemProps {
  story: HNItem;
  rank?: number;
}

export function StoryItem({ story, rank }: StoryItemProps) {
  const isExternal = !!story.url;
  const domain = isExternal ? getDomain(story.url!) : null;
  const commentsCount = story.descendants ?? 0;

  return (
    <article className="p-1">
      <div className="flex gap-2">
        {rank !== undefined && (
          <span className="text-sm text-black/60 font-mono w-6 text-right">
            {rank}.
          </span>
        )}
        <div className="flex justify-between items-center gap-2 text-xs w-full">
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-medium max-w-120 text-ellipsis text-nowrap overflow-hidden">
              {isExternal ? (
                <a
                  href={story.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-black transition-colors "
                >
                  {story.title}
                </a>
              ) : (
                <Link
                  href={`/story/${story.id}`}
                  className="hover:text-black transition-colors "
                >
                  {story.title}
                </Link>
              )}
            </h2>
            {domain && (
              <span className="text-black/60 text-xs">({domain})</span>
            )}
          </div>
          <div className="flex items-center justify-center gap-2 text-xs text-yellow-900">
            {story.score !== undefined && (
              <div className="font-medium bg-yellow-200 rounded-md px-1">
                <span>{story.score} pt</span>
              </div>
            )}

            <Link
              href={`/story/${story.id}`}
              className="hover:text-blue-900 text-blue-800"
            >
              <span className="bg-blue-200 rounded-md px-1 text-xs font-medium">
                {commentsCount}
              </span>
            </Link>
            <div className="w-25">
              <TimeAgo timestamp={story.time} />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
