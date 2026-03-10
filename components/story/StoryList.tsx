import type { HNItem } from "@/lib/types/hn";
import { StoryItem } from "./StoryItem";

interface StoryListProps {
  stories: HNItem[];
  showRank?: boolean;
}

export function StoryList({ stories, showRank = true }: StoryListProps) {
  if (stories.length === 0) {
    return <div className="p-10">No stories found.</div>;
  }

  return (
    <div className="divide-y divide-black/10 py-5">
      {stories.map((story, index) => (
        <StoryItem
          key={story.id}
          story={story}
          rank={showRank ? index + 1 : undefined}
        />
      ))}
    </div>
  );
}
