import { ArrowRight, Dumbbell } from "lucide-react";
import { useMemo, useState } from "react";
import Button from "../components/Button";
import WorkoutCard from "../components/WorkoutCard";
import { FEATURED_WORKOUTS } from "../data/exercisesData";

function WorkoutPlans() {
  const [goalFilter, setGoalFilter] = useState("All");
  const [levelFilter, setLevelFilter] = useState("All");

  const filtered = useMemo(() => {
    return FEATURED_WORKOUTS.filter((w) => {
      if (goalFilter !== "All" && w.goal !== goalFilter) return false;
      if (levelFilter !== "All" && w.experience !== levelFilter) return false;
      return true;
    });
  }, [goalFilter, levelFilter]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border pb-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-lime">
            Training Blueprints
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight mt-1">
            Workout Plans & Splits
          </h1>
          <p className="text-sm text-ink-secondary mt-1.5">
            Proven multi-day training structures ready to customize in the Workout Generator.
          </p>
        </div>
        <Button to="/workout-generator" variant="primary" size="sm">
          <Dumbbell className="w-4 h-4" />
          Build Custom Plan
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <select
          aria-label="Filter plans by goal"
          value={goalFilter}
          onChange={(e) => setGoalFilter(e.target.value)}
          className="h-10 px-3 bg-surface border border-border rounded text-sm text-ink-primary focus:outline-none focus:border-lime"
        >
          <option value="All">All Goals</option>
          <option value="Muscle Gain">Muscle Gain</option>
          <option value="Fat Loss">Fat Loss</option>
          <option value="Strength">Strength</option>
          <option value="General Fitness">General Fitness</option>
        </select>

        <select
          aria-label="Filter plans by experience"
          value={levelFilter}
          onChange={(e) => setLevelFilter(e.target.value)}
          className="h-10 px-3 bg-surface border border-border rounded text-sm text-ink-primary focus:outline-none focus:border-lime"
        >
          <option value="All">All Experience Levels</option>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((workout) => (
          <WorkoutCard key={workout.id} workout={workout} />
        ))}
      </div>
    </div>
  );
}

export default WorkoutPlans;
