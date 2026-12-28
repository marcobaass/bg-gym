import { PositionCategory, CategorySession } from "@/types/board";
import Link from "next/link";
import RatingDots from "@/components/stats/ratingDots";
import LastPlayed from "@/components/stats/lastPlayed";
import AccuracyRing from "@/components/stats/accuracyRing";

type Props = {
  entry: PositionCategory;
  sessions: CategorySession[];
  avgScore: number | null;
  canDelete: boolean;
  onDelete: () => void;
};

export default function CategoryCard({
  entry,
  sessions,
  avgScore,
  canDelete,
  onDelete,
}: Props) {
  return (
    <div className="relative rounded-2xl border border-line hover:border-fg-muted bg-surface">
      <Link
        href={`/board?categoryId=${entry.category.id}`}
        className="flex flex-col gap-4 p-5"
      >
        <h3 className="pr-9 text-lg font-semibold">{entry.category.name}</h3>
        <div className="flex items-center gap-4">
          <AccuracyRing score={avgScore} />
          <div className="flex flex-col gap-2">
            <p className="text-sm">
              {avgScore === null ? (
                "No sessions yet"
              ) : (
                <>
                  {avgScore.toFixed(1)} / 6{" "}
                  <span className="text-fg-muted">avg. last 10</span>
                </>
              )}
            </p>
            <RatingDots rating={sessions} />
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-line pt-3 text-sm">
          <p className="text-fg-muted">{entry.positions.length} positions</p>
          {/* last played component */}
          <LastPlayed lastPlayed={sessions[0]?.finishedAt ?? null} />
        </div>
      </Link>
      {canDelete && (
        <button
          type="button"
          onClick={onDelete}
          className="absolute top-2.5 right-2 size-11 rounded-[10px] text-xl text-fg-muted cursor-pointer hover:text-bad focus-visible:outline-2 focus-visible:outline-accent"
          aria-label={`Delete category ${entry.category.name}`}
        >
          ×
        </button>
      )}
    </div>
  );
}
