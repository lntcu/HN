import { fetchStories } from '@/lib/api/hn';
import { StoryFeed } from '@/components/story/StoryFeed';

export const metadata = {
  title: 'Show HN - Hacker News',
  description: 'Show HN stories from Hacker News',
};

const PAGE_SIZE = 30;

export default async function ShowStoriesPage() {
  const stories = await fetchStories('show', PAGE_SIZE);

  return (
    <main className="mx-auto max-w-4xl">
      <StoryFeed
        initialStories={stories}
        type="show"
        pageSize={PAGE_SIZE}
        showRank={true}
      />
    </main>
  );
}
