import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { Download, RefreshCw, Repeat, Save, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Button from "../components/Button";
import { EQUIPMENT_LIST, EXERCISES_DATA } from "../data/exercisesData";

const GOALS = ["Muscle Gain", "Fat Loss", "Strength", "General Fitness"];
const EXPERIENCES = ["Beginner", "Intermediate", "Advanced"];
const SPLITS = ["Auto (Recommended)", "Full Body", "Upper / Lower", "Push / Pull / Legs"];

const splitTemplates = {
  "Full Body": [
    { dayName: "Day 1 — Full Body A", muscles: ["Chest", "Back", "Quadriceps", "Abs"] },
    { dayName: "Day 2 — Full Body B", muscles: ["Shoulders", "Hamstrings", "Glutes", "Biceps"] },
    { dayName: "Day 3 — Full Body C", muscles: ["Chest", "Back", "Quadriceps", "Triceps"] },
  ],
  "Upper / Lower": [
    { dayName: "Day 1 — Upper Strength", muscles: ["Chest", "Back", "Shoulders", "Biceps"] },
    { dayName: "Day 2 — Lower Power", muscles: ["Quadriceps", "Hamstrings", "Glutes", "Calves"] },
    { dayName: "Day 3 — Upper Hypertrophy", muscles: ["Back", "Chest", "Shoulders", "Triceps"] },
    { dayName: "Day 4 — Lower & Core", muscles: ["Glutes", "Hamstrings", "Quadriceps", "Abs"] },
  ],
  "Push / Pull / Legs": [
    { dayName: "Day 1 — Push", muscles: ["Chest", "Shoulders", "Triceps"] },
    { dayName: "Day 2 — Pull", muscles: ["Back", "Biceps", "Forearms"] },
    { dayName: "Day 3 — Legs & Core", muscles: ["Quadriceps", "Hamstrings", "Glutes", "Calves", "Abs"] },
    { dayName: "Day 4 — Push Volume", muscles: ["Chest", "Shoulders", "Triceps"] },
    { dayName: "Day 5 — Pull Volume", muscles: ["Back", "Biceps", "Forearms"] },
    { dayName: "Day 6 — Lower Hypertrophy", muscles: ["Hamstrings", "Quadriceps", "Glutes", "Abs"] },
  ],
};

function resolveSplit(preferred, days) {
  if (preferred !== "Auto (Recommended)") return preferred;
  if (days <= 3) return "Full Body";
  if (days <= 4) return "Upper / Lower";
  return "Push / Pull / Legs";
}

function getVolumePrescription(goal, experience) {
  const baseSets = experience === "Beginner" ? 3 : experience === "Intermediate" ? 4 : 4;
  if (goal === "Strength") return { sets: baseSets, reps: "4–6", rest: 150 };
  if (goal === "Fat Loss") return { sets: 3, reps: "12–15", rest: 45 };
  if (goal === "Muscle Gain") return { sets: baseSets, reps: "8–12", rest: 90 };
  return { sets: 3, reps: "10–12", rest: 75 };
}

function getMovementTier(exercise) {
  const movement = `${exercise.name} ${exercise.description}`;
  if (/(explosive|plyometric|jump squat|kettlebell swing)/i.test(movement)) return 0;
  if (exercise.exerciseType === "Compound") return 1;
  if (exercise.muscleGroup === "Abs" || exercise.exerciseType === "Core") return 4;
  if (exercise.exerciseType === "Isolation") return 3;
  return 2;
}

function buildDeterministicPlan(config, seedOffset = 0) {
  const splitKey = resolveSplit(config.split, config.daysPerWeek);
  const template = splitTemplates[splitKey] || splitTemplates["Full Body"];
  const prescription = getVolumePrescription(config.goal, config.experience);
  const maxExercisesPerDay = config.duration <= 35 ? 4 : config.duration <= 50 ? 5 : 6;

  const availablePool = EXERCISES_DATA.filter((ex) =>
    config.equipment.length === 0 ? true : config.equipment.includes(ex.equipment)
  );
  const fallbackPool = availablePool.length >= 6 ? availablePool : EXERCISES_DATA;

  const days = [];
  for (let i = 0; i < config.daysPerWeek; i++) {
    const blueprint = template[i % template.length];
    const picked = [];
    const usedIds = new Set();

    blueprint.muscles.forEach((muscle, mIdx) => {
      if (picked.length >= maxExercisesPerDay) return;
      const candidates = fallbackPool.filter(
        (ex) => ex.muscleGroup === muscle && !usedIds.has(ex.id)
      );
      if (candidates.length > 0) {
        const chosen = candidates[(i + mIdx + seedOffset) % candidates.length];
        usedIds.add(chosen.id);
        picked.push({
          ...chosen,
          sets: prescription.sets,
          reps: prescription.reps,
          restSeconds: prescription.rest,
        });
      }
    });

    // Fill up to target duration volume if needed
    let extraIdx = 0;
    while (picked.length < Math.min(maxExercisesPerDay, fallbackPool.length) && extraIdx < fallbackPool.length) {
      const candidate = fallbackPool[(extraIdx + i + seedOffset) % fallbackPool.length];
      if (!usedIds.has(candidate.id) && blueprint.muscles.includes(candidate.muscleGroup)) {
        usedIds.add(candidate.id);
        picked.push({
          ...candidate,
          sets: prescription.sets,
          reps: prescription.reps,
          restSeconds: prescription.rest,
        });
      }
      extraIdx++;
    }

    picked.sort((a, b) => getMovementTier(a) - getMovementTier(b));

    days.push({
      dayNumber: i + 1,
      title: blueprint.dayName,
      muscles: blueprint.muscles,
      estimatedMinutes: Math.max(25, picked.length * 9 + 8),
      exercises: picked,
    });
  }

  return {
    id: `plan-${Date.now()}`,
    name: `${config.goal} · ${splitKey} (${config.daysPerWeek}d)`,
    goal: config.goal,
    experience: config.experience,
    daysPerWeek: config.daysPerWeek,
    duration: config.duration,
    split: splitKey,
    createdAt: new Date().toISOString(),
    days,
  };
}

function WorkoutGenerator() {
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState({
    goal: searchParams.get("goal") || "Muscle Gain",
    experience: searchParams.get("exp") || "Intermediate",
    gender: "Prefer not to say",
    age: 24,
    weight: 72,
    height: 175,
    equipment: ["Dumbbells", "Barbell", "Cable", "Bodyweight"],
    daysPerWeek: Number(searchParams.get("days")) || 4,
    duration: 55,
    split: "Auto (Recommended)",
  });

  const [seedOffset, setSeedOffset] = useState(0);
  const [plan, setPlan] = useState(() => buildDeterministicPlan(form, 0));
  const [savedNotice, setSavedNotice] = useState("");

  useEffect(() => {
    setPlan(buildDeterministicPlan(form, seedOffset));
  }, [form, seedOffset]);

  const toggleEquipment = (eq) => {
    setForm((prev) => {
      const exists = prev.equipment.includes(eq);
      const next = exists
        ? prev.equipment.filter((item) => item !== eq)
        : [...prev.equipment, eq];
      return { ...prev, equipment: next };
    });
  };

  const replaceExercise = (dayIndex, exIndex) => {
    setPlan((prev) => {
      const nextDays = [...prev.days];
      const day = { ...nextDays[dayIndex] };
      const currentEx = day.exercises[exIndex];
      const pool = EXERCISES_DATA.filter(
        (item) =>
          item.muscleGroup === currentEx.muscleGroup &&
          item.id !== currentEx.id &&
          (form.equipment.length === 0 || form.equipment.includes(item.equipment))
      );
      const fallback = EXERCISES_DATA.filter(
        (item) => item.muscleGroup === currentEx.muscleGroup && item.id !== currentEx.id
      );
      const candidates = pool.length ? pool : fallback;
      if (!candidates.length) return prev;
      const replacement = candidates[Math.floor(Math.random() * candidates.length)];

      const nextExercises = [...day.exercises];
      nextExercises[exIndex] = {
        ...replacement,
        sets: currentEx.sets,
        reps: currentEx.reps,
        restSeconds: currentEx.restSeconds,
      };
      day.exercises = nextExercises;
      nextDays[dayIndex] = day;
      return { ...prev, days: nextDays };
    });
  };

  const updateSetRep = (dayIndex, exIndex, field, value) => {
    setPlan((prev) => {
      const nextDays = [...prev.days];
      const day = { ...nextDays[dayIndex] };
      const nextExercises = [...day.exercises];
      nextExercises[exIndex] = { ...nextExercises[exIndex], [field]: value };
      day.exercises = nextExercises;
      nextDays[dayIndex] = day;
      return { ...prev, days: nextDays };
    });
  };

  const savePlanLocally = () => {
    const existing = JSON.parse(localStorage.getItem("fitwithabhi_saved_plans") || "[]");
    localStorage.setItem("fitwithabhi_saved_plans", JSON.stringify([plan, ...existing].slice(0, 10)));
    setSavedNotice("Plan saved locally. Sign in to sync it with your account.");
    setTimeout(() => setSavedNotice(""), 3500);
  };

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("FitWithAbhi — Personalized Workout Plan", 14, 18);
    doc.setFontSize(10);
    doc.text(
      `Goal: ${plan.goal} | Level: ${plan.experience} | Split: ${plan.split} | ${plan.daysPerWeek} Days/Week`,
      14,
      26
    );

    let startY = 34;
    plan.days.forEach((day) => {
      autoTable(doc, {
        startY,
        head: [[day.title, "Target", "Equipment", "Sets", "Reps", "Rest"]],
        body: day.exercises.map((ex) => [
          ex.name,
          ex.muscleGroup,
          ex.equipment,
          String(ex.sets),
          String(ex.reps),
          `${ex.restSeconds}s`,
        ]),
        theme: "grid",
        headStyles: { fillColor: [25, 27, 25], textColor: [184, 243, 74] },
        styles: { fontSize: 9 },
      });
      startY = doc.lastAutoTable.finalY + 10;
    });

    doc.save(`FitWithAbhi-${plan.goal.replace(/\s+/g, "-")}.pdf`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="border-b border-border pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-lime">
            Personalized Split Builder
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight mt-1">
            Workout Generator
          </h1>
          <p className="text-sm text-ink-secondary mt-1.5">
            Configure your training parameters to generate, customize, and export a structured plan.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button variant="secondary" size="sm" onClick={() => setSeedOffset((s) => s + 1)}>
            <RefreshCw className="w-3.5 h-3.5" />
            Regenerate
          </Button>
          <Button variant="secondary" size="sm" onClick={savePlanLocally}>
            <Save className="w-3.5 h-3.5" />
            Save Plan
          </Button>
          <Button variant="primary" size="sm" onClick={exportPDF}>
            <Download className="w-3.5 h-3.5" />
            Export PDF
          </Button>
        </div>
      </div>

      {savedNotice && (
        <div className="bg-lime/10 border border-lime/40 text-lime text-sm px-4 py-3 rounded">
          {savedNotice}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Configuration Panel */}
        <aside className="lg:col-span-4 bg-surface border border-border rounded-md p-6 space-y-5">
          <h2 className="font-display font-bold text-lg flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-lime" />
            Your Training Profile
          </h2>

          <div className="space-y-4 text-sm">
            <div>
              <label className="block text-xs text-ink-secondary mb-1.5">Fitness Goal</label>
              <select
                value={form.goal}
                onChange={(e) => setForm({ ...form, goal: e.target.value })}
                className="w-full h-10 px-3 bg-canvas border border-border rounded text-ink-primary focus:outline-none focus:border-lime"
              >
                {GOALS.map((g) => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs text-ink-secondary mb-1.5">Experience Level</label>
              <select
                value={form.experience}
                onChange={(e) => setForm({ ...form, experience: e.target.value })}
                className="w-full h-10 px-3 bg-canvas border border-border rounded text-ink-primary focus:outline-none focus:border-lime"
              >
                {EXPERIENCES.map((exp) => (
                  <option key={exp} value={exp}>{exp}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <div>
                <label className="block text-xs text-ink-secondary mb-1.5">Age</label>
                <input
                  type="number"
                  min={14}
                  max={90}
                  value={form.age}
                  onChange={(e) => setForm({ ...form, age: Number(e.target.value) })}
                  className="w-full h-10 px-2.5 bg-canvas border border-border rounded text-ink-primary focus:outline-none focus:border-lime"
                />
              </div>
              <div>
                <label className="block text-xs text-ink-secondary mb-1.5">Weight (kg)</label>
                <input
                  type="number"
                  min={35}
                  max={250}
                  value={form.weight}
                  onChange={(e) => setForm({ ...form, weight: Number(e.target.value) })}
                  className="w-full h-10 px-2.5 bg-canvas border border-border rounded text-ink-primary focus:outline-none focus:border-lime"
                />
              </div>
              <div>
                <label className="block text-xs text-ink-secondary mb-1.5">Height (cm)</label>
                <input
                  type="number"
                  min={120}
                  max={230}
                  value={form.height}
                  onChange={(e) => setForm({ ...form, height: Number(e.target.value) })}
                  className="w-full h-10 px-2.5 bg-canvas border border-border rounded text-ink-primary focus:outline-none focus:border-lime"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-ink-secondary mb-1.5">
                  Days / Week ({form.daysPerWeek})
                </label>
                <input
                  type="range"
                  min={2}
                  max={6}
                  value={form.daysPerWeek}
                  onChange={(e) => setForm({ ...form, daysPerWeek: Number(e.target.value) })}
                  className="w-full accent-lime"
                />
              </div>
              <div>
                <label className="block text-xs text-ink-secondary mb-1.5">
                  Duration ({form.duration}m)
                </label>
                <input
                  type="range"
                  min={30}
                  max={90}
                  step={5}
                  value={form.duration}
                  onChange={(e) => setForm({ ...form, duration: Number(e.target.value) })}
                  className="w-full accent-lime"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-ink-secondary mb-1.5">Preferred Split</label>
              <select
                value={form.split}
                onChange={(e) => setForm({ ...form, split: e.target.value })}
                className="w-full h-10 px-3 bg-canvas border border-border rounded text-ink-primary focus:outline-none focus:border-lime"
              >
                {SPLITS.map((sp) => (
                  <option key={sp} value={sp}>{sp}</option>
                ))}
              </select>
            </div>

            <div>
              <span className="block text-xs text-ink-secondary mb-2">Available Equipment</span>
              <div className="flex flex-wrap gap-1.5">
                {EQUIPMENT_LIST.map((eq) => {
                  const selected = form.equipment.includes(eq);
                  return (
                    <button
                      key={eq}
                      type="button"
                      onClick={() => toggleEquipment(eq)}
                      className={`px-2.5 py-1 rounded text-xs border transition-colors ${
                        selected
                          ? "bg-lime text-canvas border-lime font-semibold"
                          : "bg-canvas text-ink-secondary border-border hover:text-ink-primary"
                      }`}
                    >
                      {eq}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </aside>

        {/* Generated Schedule */}
        <div className="lg:col-span-8 space-y-5">
          {plan.days.map((day, dIdx) => (
            <div key={day.dayNumber} className="bg-surface border border-border rounded-md overflow-hidden">
              <div className="px-5 py-4 border-b border-border bg-surface-elevated flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-display font-bold text-lg">{day.title}</h3>
                  <p className="text-xs text-ink-secondary">
                    Focus: {day.muscles.join(" · ")}
                  </p>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded bg-canvas border border-border text-lime">
                  ~{day.estimatedMinutes} min
                </span>
              </div>

              <div className="divide-y divide-border">
                {day.exercises.map((ex, eIdx) => (
                  <div
                    key={`${ex.id}-${eIdx}`}
                    className="p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <Link
                        to={`/exercises/${ex.slug}`}
                        className="font-semibold text-sm text-ink-primary hover:text-lime transition-colors"
                      >
                        {ex.name}
                      </Link>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-ink-secondary">
                        <span>{ex.muscleGroup}</span>
                        <span>·</span>
                        <span>{ex.equipment}</span>
                        <span>·</span>
                        <span>Rest {ex.restSeconds}s</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <label className="text-xs text-ink-muted">Sets</label>
                      <input
                        type="number"
                        min={1}
                        max={8}
                        value={ex.sets}
                        onChange={(e) => updateSetRep(dIdx, eIdx, "sets", Number(e.target.value))}
                        className="w-14 h-8 px-2 bg-canvas border border-border rounded text-xs text-center text-ink-primary"
                      />
                      <label className="text-xs text-ink-muted ml-1">Reps</label>
                      <input
                        type="text"
                        value={ex.reps}
                        onChange={(e) => updateSetRep(dIdx, eIdx, "reps", e.target.value)}
                        className="w-16 h-8 px-2 bg-canvas border border-border rounded text-xs text-center text-ink-primary"
                      />
                      <button
                        type="button"
                        onClick={() => replaceExercise(dIdx, eIdx)}
                        title="Swap exercise"
                        className="h-8 px-2.5 rounded border border-border bg-canvas text-xs text-ink-secondary hover:text-lime hover:border-lime/50 inline-flex items-center gap-1"
                      >
                        <Repeat className="w-3.5 h-3.5" />
                        Swap
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default WorkoutGenerator;
