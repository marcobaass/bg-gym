"use client";

import clsx from "clsx";

import { getScoreColor } from "@/utils/scoring-utils";

export default function RatingDots({ rating }) {
  const sessions = rating ?? [];

  return (
    <div className="flex gap-1 items-center mb-1 mt-1">
      {Array.from({ length: 10 }).map((_, index) => {
        const session = sessions[index];

        return (
          <div
            key={index}
            className={clsx(
              "size-2.5 rounded-full",
              !session && "border border-fg-disabled",
            )}
            style={{
              backgroundColor:
                session && getScoreColor(session.scorePerPosition),
            }}
          ></div>
        );
      })}
    </div>
  );
}
