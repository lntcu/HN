import type { HNItem, HNUser, StoryType } from '@/lib/types/hn';

const BASE_URL = 'https://hacker-news.firebaseio.com/v0';

export async function fetchStoryIds(type: StoryType): Promise<number[]> {
  const endpoint = `${BASE_URL}/${type}stories.json`;

  try {
    const res = await fetch(endpoint, {
      next: { revalidate: 60 }, // Revalidate every 60 seconds
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch ${type} stories`);
    }

    return res.json();
  } catch (error) {
    console.error(`Error fetching ${type} stories:`, error);
    return [];
  }
}

export async function fetchItem(id: number): Promise<HNItem | null> {
  try {
    const res = await fetch(`${BASE_URL}/item/${id}.json`, {
      next: { revalidate: 300 }, // Revalidate every 5 minutes
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch item ${id}`);
    }

    return res.json();
  } catch (error) {
    console.error(`Error fetching item ${id}:`, error);
    return null;
  }
}

export async function fetchItems(ids: number[]): Promise<(HNItem | null)[]> {
  return Promise.all(ids.map((id) => fetchItem(id)));
}

export async function fetchUser(id: string): Promise<HNUser | null> {
  try {
    const res = await fetch(`${BASE_URL}/user/${id}.json`, {
      next: { revalidate: 300 },
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch user ${id}`);
    }

    return res.json();
  } catch (error) {
    console.error(`Error fetching user ${id}:`, error);
    return null;
  }
}

export async function fetchStories(
  type: StoryType,
  limit = 30,
  offset = 0
): Promise<HNItem[]> {
  const ids = await fetchStoryIds(type);
  const limitedIds = ids.slice(offset, offset + limit);
  const items = await fetchItems(limitedIds);

  // Filter out null items and deleted/dead items
  return items.filter((item): item is HNItem =>
    item !== null && !item.deleted && !item.dead
  );
}
