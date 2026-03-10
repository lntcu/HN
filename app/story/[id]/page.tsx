import { fetchItem } from "@/lib/api/hn";
import { StoryDetail } from "@/components/story/StoryDetail";
import { CommentTree } from "@/components/story/CommentTree";
import { notFound } from "next/navigation";

interface StoryPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: StoryPageProps) {
  const { id } = await params;
  const story = await fetchItem(Number(id));

  if (!story) {
    return {
      title: "Story Not Found",
    };
  }

  return {
    title: `${story.title}`,
    description: story.text
      ? story.text.slice(0, 155).replace(/<[^>]*>/g, "")
      : story.title,
  };
}

export default async function StoryPage({ params }: StoryPageProps) {
  const { id } = await params;
  const story = await fetchItem(Number(id));

  if (!story || story.deleted || story.dead) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-4xl px-4">
      <StoryDetail story={story} />

      {story.kids && story.kids.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-sm font-medium text-black/60 uppercase">
            Comments
          </h2>
          <div className="space-y-5">
            {story.kids.map((commentId) => (
              <CommentTree key={commentId} commentId={commentId} depth={0} />
            ))}
          </div>
        </div>
      )}

      {(!story.kids || story.kids.length === 0) && (
        <div className="text-black/60 font-medium py-1 text-sm">
          No comments yet.
        </div>
      )}
    </main>
  );
}
