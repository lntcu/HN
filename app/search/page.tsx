import { SearchStories } from "@/components/search/SearchStories";

export const metadata = {
  title: "Search - Hacker News",
  description: "Search Hacker News stories",
};

type SearchPageProps = {
  searchParams?: {
    q?: string;
  };
};

export default function SearchPage({ searchParams }: SearchPageProps) {
  const query =
    typeof searchParams?.q === "string" ? searchParams.q : "";

  return (
    <main className="mx-auto max-w-4xl">
      <SearchStories initialQuery={query} />
    </main>
  );
}
