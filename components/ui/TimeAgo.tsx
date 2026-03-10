"use client";

import { useEffect, useState } from "react";
import { formatTimeAgo } from "@/lib/utils/format";

interface TimeAgoProps {
  timestamp: number;
}

export function TimeAgo({ timestamp }: TimeAgoProps) {
  const [timeAgo, setTimeAgo] = useState(formatTimeAgo(timestamp));

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeAgo(formatTimeAgo(timestamp));
    }, 60000);

    return () => clearInterval(interval);
  }, [timestamp]);

  return <span className="block text-right">{timeAgo}</span>;
}
