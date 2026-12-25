import { ArrowRight, Calendar, Clock, Target } from "lucide-react";
import { Link } from "react-router-dom";

function WorkoutCard({ workout }) {
  return (
    <article className="bg-surface border border-border hover:border-border-strong rounded-md p-6 flex flex-col justify-between transition-colors">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-lime bg-lime/10 border border-lime/25 px-2.5 py-0.5 rounded">
            {workout.goal}
          </span>
          <span className="text-xs text-ink-secondary">{workout.experience}</span>
        </div>

        <div>
          <h3 className="font-display font-bold text-xl text-ink-primary">{workout.title}</h3>
          <p className="mt-2 text-sm text-ink-secondary leading-relaxed">{workout.description}</p>
        </div>

        <div className="grid grid-cols-3 gap-2 pt-2 border-t border-border text-xs text-ink-secondary">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-lime" />
            <span>{workout.daysPerWeek}d / wk</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-lime" />
            <span>{workout.duration}</span>
          </div>
          <div className="flex items-center gap-1.5 truncate">
            <Target className="w-3.5 h-3.5 text-lime shrink-0" />
            <span className="truncate">{workout.split}</span>
          </div>
        </div>
      </div>

      <div className="mt-5 pt-4 border-t border-border flex items-center justify-between">
        <div className="flex flex-wrap gap-1.5">
          {workout.muscles.slice(0, 3).map((m) => (
            <span key={m} className="text-[11px] px-2 py-0.5 bg-canvas border border-border rounded text-ink-secondary">
              {m}
            </span>
          ))}
        </div>
        <Link
          to={`/workout-generator?goal=${encodeURIComponent(workout.goal)}&exp=${encodeURIComponent(workout.experience)}&days=${workout.daysPerWeek}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-lime hover:text-lime-hover shrink-0 ml-2"
        >
          Customize
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </article>
  );
}

export default WorkoutCard;
