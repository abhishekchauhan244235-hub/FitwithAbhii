import { Check, Play, Plus, RotateCcw, Timer, Trash2, Trophy } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import Button from "../components/Button";
import { EXERCISES_DATA } from "../data/exercisesData";

const SESSIONS_STORAGE_KEY = "fitwithabhi_workout_sessions";

function formatClock(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function WorkoutTracker() {
  const [workoutActive, setWorkoutActive] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [restSec, setRestSec] = useState(0);
  const [restRunning, setRestRunning] = useState(false);
  const [selectedExerciseId, setSelectedExerciseId] = useState(EXERCISES_DATA[0].id);
  const [loggedExercises, setLoggedExercises] = useState([]);
  const [sessions, setSessions] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(SESSIONS_STORAGE_KEY) || "[]");
    } catch {
      return [];
    }
  });
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    if (!workoutActive) return;
    const id = setInterval(() => setElapsedSec((prev) => prev + 1), 1000);
    return () => clearInterval(id);
  }, [workoutActive]);

  useEffect(() => {
    if (!restRunning || restSec <= 0) {
      if (restRunning && restSec <= 0) setRestRunning(false);
      return;
    }
    const id = setInterval(() => setRestSec((prev) => Math.max(0, prev - 1)), 1000);
    return () => clearInterval(id);
  }, [restRunning, restSec]);

  const startRestTimer = (seconds = 90) => {
    setRestSec(seconds);
    setRestRunning(true);
  };

  const addExerciseToSession = () => {
    const ex = EXERCISES_DATA.find((item) => item.id === selectedExerciseId);
    if (!ex) return;
    if (!workoutActive) setWorkoutActive(true);
    setLoggedExercises((prev) => [
      ...prev,
      {
        exerciseId: ex.id,
        name: ex.name,
        muscleGroup: ex.muscleGroup,
        sets: [{ reps: 10, weight: 20, completed: false }],
      },
    ]);
  };

  const addSet = (exIdx) => {
    setLoggedExercises((prev) =>
      prev.map((item, idx) => {
        if (idx !== exIdx) return item;
        const last = item.sets[item.sets.length - 1] || { reps: 10, weight: 20 };
        return {
          ...item,
          sets: [...item.sets, { reps: last.reps, weight: last.weight, completed: false }],
        };
      })
    );
  };

  const updateSet = (exIdx, setIdx, field, val) => {
    setLoggedExercises((prev) =>
      prev.map((item, idx) => {
        if (idx !== exIdx) return item;
        const sets = item.sets.map((s, sIdx) => (sIdx === setIdx ? { ...s, [field]: val } : s));
        return { ...item, sets };
      })
    );
  };

  const removeExercise = (exIdx) => {
    setLoggedExercises((prev) => prev.filter((_, idx) => idx !== exIdx));
  };

  const summary = useMemo(() => {
    let totalSets = 0;
    let totalVolume = 0;
    let heaviestLift = 0;

    loggedExercises.forEach((ex) => {
      ex.sets.forEach((s) => {
        if (s.completed) {
          totalSets += 1;
          totalVolume += Number(s.reps || 0) * Number(s.weight || 0);
          if (Number(s.weight || 0) > heaviestLift) heaviestLift = Number(s.weight || 0);
        }
      });
    });

    return {
      totalExercises: loggedExercises.length,
      totalSets,
      totalVolume,
      heaviestLift,
    };
  }, [loggedExercises]);

  const completeWorkout = () => {
    if (loggedExercises.length === 0) {
      setStatusMessage("Add at least one exercise before completing your workout.");
      return;
    }

    const newSession = {
      id: `session-${Date.now()}`,
      completedAt: new Date().toISOString(),
      durationSeconds: Math.max(60, elapsedSec),
      totalExercises: summary.totalExercises,
      totalSets: summary.totalSets,
      totalVolume: summary.totalVolume,
      heaviestLift: summary.heaviestLift,
      exercises: loggedExercises,
    };

    const next = [newSession, ...sessions];
    setSessions(next);
    localStorage.setItem(SESSIONS_STORAGE_KEY, JSON.stringify(next));
    setWorkoutActive(false);
    setElapsedSec(0);
    setRestRunning(false);
    setRestSec(0);
    setLoggedExercises([]);
    setStatusMessage("Workout logged! Your Progress dashboard has been updated.");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border pb-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-lime">
            Live Training Log
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight mt-1">
            Workout Tracker
          </h1>
          <p className="text-sm text-ink-secondary mt-1.5">
            Track sets, reps, weights, rest intervals, and total training volume in real time.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {!workoutActive ? (
            <Button variant="primary" onClick={() => setWorkoutActive(true)}>
              <Play className="w-4 h-4" />
              Start Workout
            </Button>
          ) : (
            <Button variant="primary" onClick={completeWorkout}>
              <Check className="w-4 h-4" />
              Complete Workout
            </Button>
          )}
        </div>
      </div>

      {statusMessage && (
        <div className="bg-lime/10 border border-lime/40 text-lime text-sm px-4 py-3 rounded">
          {statusMessage}
        </div>
      )}

      {/* Metrics Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-surface border border-border rounded-md p-4">
          <p className="text-xs text-ink-secondary">Duration</p>
          <p className="font-display font-bold text-2xl text-lime mt-1">{formatClock(elapsedSec)}</p>
        </div>
        <div className="bg-surface border border-border rounded-md p-4">
          <p className="text-xs text-ink-secondary">Exercises</p>
          <p className="font-display font-bold text-2xl mt-1">{summary.totalExercises}</p>
        </div>
        <div className="bg-surface border border-border rounded-md p-4">
          <p className="text-xs text-ink-secondary">Completed Sets</p>
          <p className="font-display font-bold text-2xl mt-1">{summary.totalSets}</p>
        </div>
        <div className="bg-surface border border-border rounded-md p-4">
          <p className="text-xs text-ink-secondary">Total Volume</p>
          <p className="font-display font-bold text-2xl mt-1">{summary.totalVolume.toLocaleString()} kg</p>
        </div>
        <div className="bg-surface border border-border rounded-md p-4 col-span-2 lg:col-span-1">
          <p className="text-xs text-ink-secondary flex items-center gap-1.5">
            <Timer className="w-3.5 h-3.5 text-lime" /> Rest Timer
          </p>
          <div className="flex items-center justify-between mt-1">
            <span className="font-display font-bold text-2xl">{formatClock(restSec)}</span>
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => startRestTimer(60)}
                className="px-2 py-1 text-[11px] rounded bg-canvas border border-border hover:border-lime"
              >
                60s
              </button>
              <button
                type="button"
                onClick={() => startRestTimer(90)}
                className="px-2 py-1 text-[11px] rounded bg-canvas border border-border hover:border-lime"
              >
                90s
              </button>
              <button
                type="button"
                onClick={() => {
                  setRestRunning(false);
                  setRestSec(0);
                }}
                aria-label="Reset rest timer"
                className="p-1 text-ink-secondary hover:text-ink-primary"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Exercise Selector */}
      <div className="bg-surface border border-border rounded-md p-5 flex flex-col sm:flex-row gap-3">
        <select
          aria-label="Select exercise to log"
          value={selectedExerciseId}
          onChange={(e) => setSelectedExerciseId(e.target.value)}
          className="flex-1 h-11 px-3 bg-canvas border border-border rounded text-sm text-ink-primary focus:outline-none focus:border-lime"
        >
          {EXERCISES_DATA.map((ex) => (
            <option key={ex.id} value={ex.id}>
              {ex.name} ({ex.muscleGroup} · {ex.equipment})
            </option>
          ))}
        </select>
        <Button variant="secondary" onClick={addExerciseToSession}>
          <Plus className="w-4 h-4" />
          Add Exercise
        </Button>
      </div>

      {/* Logged Exercises */}
      {loggedExercises.length > 0 ? (
        <div className="space-y-4">
          {loggedExercises.map((ex, exIdx) => (
            <div key={`${ex.exerciseId}-${exIdx}`} className="bg-surface border border-border rounded-md p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-display font-bold text-lg">{ex.name}</h2>
                  <p className="text-xs text-ink-secondary">{ex.muscleGroup}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="secondary" size="sm" onClick={() => addSet(exIdx)}>
                    <Plus className="w-3.5 h-3.5" />
                    Add Set
                  </Button>
                  <button
                    type="button"
                    onClick={() => removeExercise(exIdx)}
                    aria-label="Remove exercise"
                    className="p-2 rounded border border-border text-ink-secondary hover:text-rose-400"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                {ex.sets.map((s, setIdx) => (
                  <div key={setIdx} className="grid grid-cols-12 gap-2 items-center text-sm">
                    <span className="col-span-2 text-xs text-ink-secondary font-medium">
                      Set {setIdx + 1}
                    </span>
                    <div className="col-span-4">
                      <input
                        type="number"
                        min={0}
                        value={s.weight}
                        onChange={(e) => updateSet(exIdx, setIdx, "weight", Number(e.target.value))}
                        className="w-full h-9 px-3 bg-canvas border border-border rounded text-xs"
                        aria-label="Weight in kg"
                        placeholder="kg"
                      />
                    </div>
                    <div className="col-span-4">
                      <input
                        type="number"
                        min={1}
                        value={s.reps}
                        onChange={(e) => updateSet(exIdx, setIdx, "reps", Number(e.target.value))}
                        className="w-full h-9 px-3 bg-canvas border border-border rounded text-xs"
                        aria-label="Repetitions"
                        placeholder="reps"
                      />
                    </div>
                    <div className="col-span-2 flex justify-end">
                      <button
                        type="button"
                        onClick={() => {
                          updateSet(exIdx, setIdx, "completed", !s.completed);
                          if (!s.completed) startRestTimer(90);
                        }}
                        className={`h-9 px-3 rounded border text-xs font-semibold transition-colors ${
                          s.completed
                            ? "bg-lime text-canvas border-lime"
                            : "bg-canvas text-ink-secondary border-border hover:border-lime"
                        }`}
                      >
                        {s.completed ? "Done" : "Log"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-surface border border-border rounded-md p-10 text-center space-y-2">
          <p className="font-display font-semibold text-base">Ready to train</p>
          <p className="text-sm text-ink-secondary">
            Select an exercise above and click <strong>Add Exercise</strong> to begin logging sets.
          </p>
        </div>
      )}

      {/* Recent Logged History */}
      {sessions.length > 0 && (
        <section className="pt-4 border-t border-border space-y-4">
          <h2 className="font-display font-bold text-xl flex items-center gap-2">
            <Trophy className="w-5 h-5 text-lime" />
            Recent Workout History ({sessions.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {sessions.slice(0, 6).map((sess) => (
              <div key={sess.id} className="bg-surface border border-border rounded-md p-4 space-y-2">
                <div className="flex justify-between text-xs text-ink-secondary">
                  <span>{new Date(sess.completedAt).toLocaleDateString()}</span>
                  <span className="text-lime font-semibold">{formatClock(sess.durationSeconds)}</span>
                </div>
                <p className="font-display font-bold text-base">
                  {sess.totalExercises} Exercises · {sess.totalSets} Sets
                </p>
                <p className="text-xs text-ink-secondary">
                  Volume: <strong className="text-ink-primary">{sess.totalVolume} kg</strong> · Peak:{" "}
                  <strong className="text-ink-primary">{sess.heaviestLift} kg</strong>
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default WorkoutTracker;
