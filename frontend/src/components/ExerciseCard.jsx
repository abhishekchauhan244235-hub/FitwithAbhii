import { ArrowUpRight, Bookmark, Dumbbell, Layers } from "lucide-react";
import { Link } from "react-router-dom";

const difficultyStyles = {
  Beginner: "text-lime border-lime/30 bg-lime/10",
  Intermediate: "text-amber-300 border-amber-400/30 bg-amber-400/10",
  Advanced: "text-rose-300 border-rose-400/30 bg-rose-400/10",
};

function ExerciseCard({ exercise, isFavorite = false, onToggleFavorite }) {
  const badgeClass = difficultyStyles[exercise.difficulty] || "text-ink-secondary border-border bg-surface-elevated";

  return (
    <article className="bg-surface border border-border hover:border-border-strong rounded-md p-5 flex flex-col justify-between transition-colors group">
      <div className="space-y-3.5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded border border-border bg-canvas text-ink-secondary">
              {exercise.muscleGroup}
            </span>
            <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded border ${badgeClass}`}>
              {exercise.difficulty}
            </span>
          </div>
          {onToggleFavorite && (
            <button
              type="button"
              onClick={() => onToggleFavorite(exercise.id)}
              aria-label={isFavorite ? `Remove ${exercise.name} from favorites` : `Save ${exercise.name} to favorites`}
              aria-pressed={isFavorite}
              className={`p-1.5 rounded border transition-colors ${
                isFavorite
                  ? "border-lime/50 bg-lime/15 text-lime"
                  : "border-border text-ink-secondary hover:text-ink-primary hover:border-border-strong"
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isFavorite ? "fill-current" : ""}`} />
            </button>
          )}
        </div>

        <div>
          <h3 className="font-display font-bold text-lg text-ink-primary group-hover:text-lime transition-colors">
            <Link to={`/exercises/${exercise.slug}`} className="focus:outline-none">
              {exercise.name}
            </Link>
          </h3>
          <p className="mt-1.5 text-sm text-ink-secondary line-clamp-2 leading-relaxed">
            {exercise.description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-ink-secondary pt-1">
          <span className="inline-flex items-center gap-1.5">
            <Dumbbell className="w-3.5 h-3.5 text-lime" />
            {exercise.equipment}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-ink-muted" />
            {exercise.setsReps}
          </span>
        </div>
      </div>

      <div className="mt-5 pt-4 border-t border-border flex items-center justify-between">
        <span className="text-xs text-ink-muted">
          {exercise.secondaryMuscles?.length
            ? `Also hits: ${exercise.secondaryMuscles.slice(0, 2).join(", ")}`
            : exercise.exerciseType}
        </span>
        <Link
          to={`/exercises/${exercise.slug}`}
          className="inline-flex items-center gap-1 text-xs font-semibold text-lime hover:text-lime-hover"
        >
          View Details
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </article>
  );
}

export default ExerciseCard;
