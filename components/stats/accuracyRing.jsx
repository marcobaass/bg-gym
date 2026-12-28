"use client";

import { getScoreColor } from "@/utils/scoring-utils";

export default function AccuracyRing({ score }) {
  const fraction = score / 6;
  const radius = 14;
  const circumference = 2 * Math.PI * radius;
  const visible = circumference * fraction;
  const strokeDasharray = `${visible} ${circumference - visible}`;
  const percent = Math.round(fraction * 100);

  return (
    <div className="size-14 shrink-0 relative block">
      <svg
        viewBox="0 0 38 38"
        xmlns="http://www.w3.org/2000/svg"
        className="-rotate-90"
      >
        <circle
          className="fill-none stroke-line"
          cx="19"
          cy="19"
          r="14"
          strokeWidth="3"
        ></circle>
        {score !== null && (
          <circle
            className="fill-none"
            stroke={getScoreColor(score)}
            cx="19"
            cy="19"
            r="14"
            strokeDasharray={strokeDasharray}
            strokeDashoffset={0}
            strokeWidth="3"
            strokeLinecap="round"
          ></circle>
        )}
      </svg>
      <div className="absolute inset-0 flex items-center justify-center text-xs font-mono">
        {score === null ? "-" : `${percent}%`}
      </div>
    </div>
  );
}
