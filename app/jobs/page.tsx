import { fetchStories } from '@/lib/api/hn';
import { StoryFeed } from '@/components/story/StoryFeed';

export const metadata = {
  title: 'Jobs - Hacker News',
  description: 'Job postings from Hacker News',
};

const PAGE_SIZE = 30;

export default async function JobsPage() {
  const stories = await fetchStories('job', PAGE_SIZE);

  return (
    <main className="mx-auto max-w-4xl">
      <StoryFeed
        initialStories={stories}
        type="job"
        pageSize={PAGE_SIZE}
        showRank={true}
      />
    </main>
  );
}
