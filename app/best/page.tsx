import { fetchStories } from '@/lib/api/hn';
import { StoryFeed } from '@/components/story/StoryFeed';

export const metadata = {
  title: 'Best Stories - Hacker News',
  description: 'Best stories from Hacker News',
};

const PAGE_SIZE = 30;

export default async function BestStoriesPage() {
  const stories = await fetchStories('best', PAGE_SIZE);

  return (
    <main className="mx-auto max-w-4xl">
      <StoryFeed
        initialStories={stories}
        type="best"
        pageSize={PAGE_SIZE}
        showRank={true}
      />
    </main>
  );
}
