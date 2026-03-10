"use client";

import { useState } from "react";
import Link from "next/link";
import { TimeAgo } from "@/components/ui/TimeAgo";
import type { HNItem } from "@/lib/types/hn";

interface CommentProps {
  comment: HNItem;
  depth: number;
}

export function Comment({ comment, depth }: CommentProps) {
  const [collapsed, setCollapsed] = useState(false);

  if (comment.deleted) {
    return (
      <div
        className="text-sm text-black/60"
        style={{ paddingLeft: `${depth * 16}px` }}
      >
        [deleted]
      </div>
    );
  }

  if (comment.dead) {
    return null;
  }

  return (
    <div
      className={`${depth > 0 ? "border-l-2 border-black/20 pl-3" : ""}`}
      style={{ marginLeft: depth > 0 ? `${(depth - 1) * 16}px` : "0" }}
    >
      <div className="flex items-center gap-5 text-xs text-black/60">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="hover:text-black transition-colors cursor-pointer"
          aria-label={collapsed ? "Expand comment" : "Collapse comment"}
        >
          {collapsed ? "Collapse" : "Expand"}
        </button>
        {comment.by && (
          <Link
            href={`/user/${comment.by}`}
            className="font-medium hover:text-black hover:underline"
          >
            {comment.by}
          </Link>
        )}
        <TimeAgo timestamp={comment.time} />
      </div>

      {!collapsed && (
        <>
          {comment.text && (
            <div
              className="text-sm text-medium"
              dangerouslySetInnerHTML={{ __html: comment.text }}
            />
          )}
        </>
      )}
    </div>
  );
}
