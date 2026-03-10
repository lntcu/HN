import Link from "next/link";
import type { HNItem } from "@/lib/types/hn";
import { getDomain } from "@/lib/utils/format";
import { TimeAgo } from "@/components/ui/TimeAgo";

interface StoryDetailProps {
  story: HNItem;
}

export function StoryDetail({ story }: StoryDetailProps) {
  const isExternal = !!story.url;
  const domain = isExternal ? getDomain(story.url!) : null;

  return (
    <article className="border-b border-black/10 py-5">
      <div className="flex justify-between w-full items-center">
        <div>
          <h1 className="text-sm font-medium">
            {isExternal ? (
              <a
                href={story.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-black transition-colors"
              >
                {story.title}
              </a>
            ) : (
              story.title
            )}
          </h1>
          {domain && (
            <a
              href={story.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-black/60 hover:text-black hover:underline"
            >
              {domain}
            </a>
          )}
        </div>

        <div className="flex items-center gap-5 text-sm text-black/60 flex-wrap">
          {story.score !== undefined && <span>{story.score} points</span>}
          {story.by && (
            <span>
              by{" "}
              <Link
                href={`/user/${story.by}`}
                className="hover:text-black hover:underline"
              >
                {story.by}
              </Link>
            </span>
          )}
          <TimeAgo timestamp={story.time} />
          {story.descendants !== undefined && (
            <span>{story.descendants} comments</span>
          )}
        </div>
      </div>
      {story.text && (
        <div
          className="text-sm py-5 font-medium text-black/60"
          dangerouslySetInnerHTML={{ __html: story.text }}
        />
      )}
    </article>
  );
}
