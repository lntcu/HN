"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { name: "Top", href: "/" },
  { name: "New", href: "/new" },
  { name: "Best", href: "/best" },
  { name: "Ask", href: "/ask" },
  { name: "Show", href: "/show" },
  { name: "Jobs", href: "/jobs" },
  { name: "Search", href: "/search" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="border-b border-black/10 bg-white/50 backdrop-blur-sm backdrop-saturate-200 sticky top-0 z-10">
      <div className="mx-auto max-w-4xl px-4 py-1">
        <nav className="flex items-center gap-6">
          <div className="flex gap-4">
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm transition-colors hover:text-black ${
                    isActive ? "text-black font-medium" : "text-black/60"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>
        </nav>
      </div>
    </header>
  );
}
