import {
  AlertTriangle,
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  Clock,
  Dumbbell,
  Layers,
  PlaySquare,
  ShieldAlert,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import Button from "../components/Button";
import ExerciseCard from "../components/ExerciseCard";
import MuscleMap from "../components/MuscleMap";
import { useAuth } from "../context/AuthContext";
import { EXERCISES_DATA, MUSCLE_CATEGORIES } from "../data/exercisesData";

function ExerciseDetails() {
  const { slug } = useParams();
  const { favorites, toggleFavorite } = useAuth();

  const exercise = EXERCISES_DATA.find((item) => item.slug === slug);

  if (!exercise) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-display font-bold text-3xl">Exercise Not Found</h1>
        <p className="text-sm text-ink-secondary">
          The exercise you requested is not in the directory.
        </p>
        <Button to="/exercises" variant="primary">
          Back to Exercise Library
        </Button>
      </div>
    );
  }

  const isFavorite = favorites.includes(exercise.id);
  const muscleMeta = MUSCLE_CATEGORIES.find((m) => m.id === exercise.muscleGroup);
  const related = EXERCISES_DATA.filter(
    (item) => item.muscleGroup === exercise.muscleGroup && item.id !== exercise.id
  ).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div>
        <Link
          to="/exercises"
          className="inline-flex items-center gap-2 text-sm text-ink-secondary hover:text-lime transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Exercise Library
        </Link>
      </div>

      {/* Header & Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-surface border border-border rounded-md p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded bg-lime/15 border border-lime/30 text-lime">
                    {exercise.muscleGroup}
                  </span>
                  <span className="text-xs font-medium px-2.5 py-1 rounded bg-canvas border border-border text-ink-secondary">
                    {exercise.difficulty}
                  </span>
                  <span className="text-xs font-medium px-2.5 py-1 rounded bg-canvas border border-border text-ink-secondary">
                    {exercise.exerciseType}
                  </span>
                </div>
                <h1 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight">
                  {exercise.name}
                </h1>
              </div>

              <Button
                variant={isFavorite ? "primary" : "secondary"}
                size="sm"
                onClick={() => toggleFavorite(exercise.id)}
              >
                <Bookmark className={`w-4 h-4 ${isFavorite ? "fill-current" : ""}`} />
                {isFavorite ? "Saved" : "Save Exercise"}
              </Button>
            </div>

            <p className="text-base text-ink-secondary leading-relaxed">{exercise.description}</p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-border">
              <div className="bg-canvas border border-border rounded p-3.5">
                <span className="text-xs text-ink-muted flex items-center gap-1.5">
                  <Dumbbell className="w-3.5 h-3.5 text-lime" /> Equipment
                </span>
                <p className="text-sm font-semibold mt-1">{exercise.equipment}</p>
              </div>
              <div className="bg-canvas border border-border rounded p-3.5">
                <span className="text-xs text-ink-muted flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-lime" /> Recommended Volume
                </span>
                <p className="text-sm font-semibold mt-1">{exercise.setsReps}</p>
              </div>
              <div className="bg-canvas border border-border rounded p-3.5">
                <span className="text-xs text-ink-muted flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-lime" /> Rest Window
                </span>
                <p className="text-sm font-semibold mt-1">{exercise.restSeconds} sec</p>
              </div>
            </div>
          </div>

          {/* Honest Demonstration Placeholder */}
          <div className="bg-surface border border-border rounded-md p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded bg-canvas border border-border flex items-center justify-center text-lime shrink-0">
                <PlaySquare className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-display font-bold text-base">Form Demonstration Guide</h2>
                <p className="text-xs text-ink-secondary mt-1 leading-relaxed">
                  Video demonstration slot — follow the verified step-by-step execution cues and
                  muscle targeting diagram while studio clips are configured.
                </p>
              </div>
            </div>
            <Button to="/tracker" variant="outline" size="sm" className="shrink-0">
              Log in Tracker
            </Button>
          </div>

          {/* Execution Instructions */}
          <div className="bg-surface border border-border rounded-md p-6 sm:p-8 space-y-5">
            <h2 className="font-display font-bold text-xl">Step-by-Step Execution</h2>
            <ol className="space-y-3.5">
              {exercise.instructions.map((step, index) => (
                <li key={index} className="flex items-start gap-3.5">
                  <span className="w-6 h-6 rounded bg-lime text-canvas text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {index + 1}
                  </span>
                  <p className="text-sm text-ink-secondary leading-relaxed">{step}</p>
                </li>
              ))}
            </ol>
          </div>

          {/* Common Mistakes & Safety */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-surface border border-border rounded-md p-6 space-y-3">
              <h3 className="font-display font-bold text-base flex items-center gap-2 text-amber-300">
                <AlertTriangle className="w-4 h-4" />
                Common Mistakes
              </h3>
              <ul className="space-y-2.5">
                {exercise.commonMistakes.map((item, idx) => (
                  <li key={idx} className="text-sm text-ink-secondary flex items-start gap-2">
                    <span className="text-amber-300 mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-surface border border-border rounded-md p-6 space-y-3">
              <h3 className="font-display font-bold text-base flex items-center gap-2 text-lime">
                <ShieldAlert className="w-4 h-4" />
                Safety Tips
              </h3>
              <ul className="space-y-2.5">
                {exercise.safetyTips.map((tip, idx) => (
                  <li key={idx} className="text-sm text-ink-secondary flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-lime shrink-0 mt-0.5" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Right: Target Muscle Anatomy Highlight */}
        <aside className="lg:col-span-4 space-y-5">
          <div className="bg-surface border border-border rounded-md p-6 space-y-4">
            <h2 className="font-display font-bold text-lg">Target Muscle Map</h2>
            <MuscleMap
              side={muscleMeta?.side || "front"}
              selectedMuscle={exercise.muscleGroup}
              onSelect={() => {}}
            />
            <div className="pt-4 border-t border-border space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-ink-secondary">Primary Target:</span>
                <span className="font-semibold text-lime">{exercise.muscleGroup}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-secondary">Secondary Muscles:</span>
                <span className="font-medium text-ink-primary text-right">
                  {exercise.secondaryMuscles?.length
                    ? exercise.secondaryMuscles.join(", ")
                    : "None"}
                </span>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Related Exercises */}
      {related.length > 0 && (
        <section className="pt-6 border-t border-border space-y-5">
          <h2 className="font-display font-bold text-2xl">
            More {exercise.muscleGroup} Exercises
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {related.map((ex) => (
              <ExerciseCard
                key={ex.id}
                exercise={ex}
                isFavorite={favorites.includes(ex.id)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default ExerciseDetails;
