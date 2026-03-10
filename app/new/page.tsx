import { fetchStories } from '@/lib/api/hn';
import { StoryFeed } from '@/components/story/StoryFeed';

export const metadata = {
  title: 'New Stories - Hacker News',
  description: 'New stories from Hacker News',
};

const PAGE_SIZE = 30;

export default async function NewStoriesPage() {
  const stories = await fetchStories('new', PAGE_SIZE);

  return (
    <main className="mx-auto max-w-4xl">
      <StoryFeed
        initialStories={stories}
        type="new"
        pageSize={PAGE_SIZE}
        showRank={true}
      />
    </main>
  );
}
