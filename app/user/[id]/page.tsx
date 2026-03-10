import { fetchUser } from '@/lib/api/hn';
import { UserProfile } from '@/components/user/UserProfile';
import { notFound } from 'next/navigation';

interface UserPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: UserPageProps) {
  const { id } = await params;
  const user = await fetchUser(id);

  if (!user) {
    return {
      title: 'User Not Found - Hacker News',
    };
  }

  return {
    title: `${user.id} - Hacker News`,
    description: `Profile for ${user.id} on Hacker News`,
  };
}

export default async function UserPage({ params }: UserPageProps) {
  const { id } = await params;
  const user = await fetchUser(id);

  if (!user) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-4xl">
      <UserProfile user={user} />
    </main>
  );
}
