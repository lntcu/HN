import { fetchStories } from "@/lib/api/hn";
import { StoryFeed } from "@/components/story/StoryFeed";

export const metadata = {
  title: "hn",
  description: "hn",
};

const PAGE_SIZE = 30;

export default async function TopStoriesPage() {
  const stories = await fetchStories("top", PAGE_SIZE);

  return (
    <main className="mx-auto max-w-4xl">
      <StoryFeed
        initialStories={stories}
        type="top"
        pageSize={PAGE_SIZE}
        showRank={true}
      />
    </main>
  );
}
