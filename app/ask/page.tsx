import { fetchStories } from '@/lib/api/hn';
import { StoryFeed } from '@/components/story/StoryFeed';

export const metadata = {
  title: 'Ask HN - Hacker News',
  description: 'Ask HN stories from Hacker News',
};

const PAGE_SIZE = 30;

export default async function AskStoriesPage() {
  const stories = await fetchStories('ask', PAGE_SIZE);

  return (
    <main className="mx-auto max-w-4xl">
      <StoryFeed
        initialStories={stories}
        type="ask"
        pageSize={PAGE_SIZE}
        showRank={true}
      />
    </main>
  );
}
