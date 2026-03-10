import { fetchItem } from "@/lib/api/hn";
import { Comment } from "./Comment";

interface CommentTreeProps {
  commentId: number;
  depth?: number;
}

export async function CommentTree({ commentId, depth = 0 }: CommentTreeProps) {
  const comment = await fetchItem(commentId);

  if (!comment || comment.deleted || comment.dead) {
    return null;
  }

  return (
    <div>
      <Comment comment={comment} depth={depth} />
      {comment.kids && comment.kids.length > 0 && (
        <div className="py-3">
          {comment.kids.map((kidId) => (
            <CommentTree key={kidId} commentId={kidId} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
}
