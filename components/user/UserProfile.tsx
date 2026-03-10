import type { HNUser } from '@/lib/types/hn';
import { formatDate } from '@/lib/utils/format';

interface UserProfileProps {
  user: HNUser;
}

export function UserProfile({ user }: UserProfileProps) {
  return (
    <div className="border-b border-border p-4 space-y-4">
      <div>
        <h1 className="text-2xl font-semibold mb-2">{user.id}</h1>
        <div className="flex items-center gap-4 text-sm text-foreground/60">
          <span>{user.karma} karma</span>
          <span className="text-foreground/30">•</span>
          <span>joined {formatDate(user.created)}</span>
        </div>
      </div>

      {user.about && (
        <div
          className="prose prose-sm max-w-none prose-p:my-2"
          dangerouslySetInnerHTML={{ __html: user.about }}
        />
      )}
    </div>
  );
}
