import { motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  Calculator,
  CheckCircle2,
  ClipboardList,
  Compass,
  Dumbbell,
  Flame,
  Gauge,
  HeartPulse,
  Layers,
  Scale,
  ShieldCheck,
  Sparkles,
  StretchHorizontal,
  TrendingUp,
  UserCheck,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Button from "../components/Button";
import ExerciseCard from "../components/ExerciseCard";
import MuscleMap from "../components/MuscleMap";
import WorkoutCard from "../components/WorkoutCard";
import { useAuth } from "../context/AuthContext";
import {
  EQUIPMENT_LIST,
  EXERCISES_DATA,
  FEATURED_WORKOUTS,
  MUSCLE_CATEGORIES,
  POPULAR_CATEGORIES,
} from "../data/exercisesData";

const categoryIcons = {
  Chest: Dumbbell,
  Back: Layers,
  Shoulders: Compass,
  Arms: Activity,
  Legs: TrendingUp,
  Abs: ShieldCheck,
  Flexibility: StretchHorizontal,
  Cardio: HeartPulse,
};

const calculatorShortcuts = [
  { id: "bmi", title: "BMI Calculator", desc: "Body mass index & category reference", icon: Scale },
  { id: "bmr", title: "BMR Calculator", desc: "Mifflin-St Jeor resting energy baseline", icon: HeartPulse },
  { id: "tdee", title: "TDEE Calculator", desc: "Total daily expenditure by activity", icon: Flame },
  { id: "calories", title: "Calorie Calculator", desc: "Cut, maintain, or lean-bulk targets", icon: Gauge },
  { id: "macros", title: "Macro Calculator", desc: "Daily protein, carbs & healthy fats", icon: ClipboardList },
  { id: "one-rm", title: "One Rep Max (1RM)", desc: "Estimate max lift & training zones", icon: Calculator },
];

const whyPoints = [
  {
    title: "Personalized workouts",
    desc: "Generate structured multi-day routines matched to your goal, experience level, schedule, and available gear.",
  },
  {
    title: "Exercise demonstrations",
    desc: "Step-by-step setup cues, target vs. secondary muscles, common mistakes, and safety notes on every movement.",
  },
  {
    title: "Progress tracking",
    desc: "Log live sets, reps, and weights with an integrated rest timer and track volume & personal records over time.",
  },
  {
    title: "Beginner-friendly guidance",
    desc: "Clear difficulty tiers and bodyweight/dumbbell alternatives make it simple to train safely from day one.",
  },
  {
    title: "Easy workout planning",
    desc: "Swap exercises, fine-tune sets and reps, save plans to your account, or export clean PDFs for the gym floor.",
  },
];

function Home() {
  const { favorites, toggleFavorite } = useAuth();
  const [gender, setGender] = useState(() => localStorage.getItem("fwa_anatomy_gender") || "male");
  const [side, setSide] = useState("front");
  const [selectedMuscle, setSelectedMuscle] = useState("Chest");
  const [selectedEquipment, setSelectedEquipment] = useState("All");
  const handleGenderChange = (nextGender) => {
    setGender(nextGender);
    localStorage.setItem("fwa_anatomy_gender", nextGender);
  };

  const handleSelectMuscle = (muscleId) => {
    setSelectedMuscle(muscleId);
    const meta = MUSCLE_CATEGORIES.find((m) => m.id === muscleId);
    if (meta) {
      setSide(meta.side);
    }
  };

  const activeMuscleMeta = useMemo(
    () => MUSCLE_CATEGORIES.find((m) => m.id === selectedMuscle) || MUSCLE_CATEGORIES[0],
    [selectedMuscle]
  );

  const matchingExercises = useMemo(() => {
    const targetMuscle = selectedMuscle === "Traps" ? "Back" : selectedMuscle;
    return EXERCISES_DATA.filter((ex) => {
      const hitsMuscle = ex.muscleGroup === targetMuscle;
      const matchesEquip = selectedEquipment === "All" || ex.equipment === selectedEquipment;
      return hitsMuscle && matchesEquip;
    });
  }, [selectedMuscle, selectedEquipment]);

  return (
    <div className="bg-canvas text-ink-primary">
      {/* B. Hero Section */}
      <section className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-lime border border-lime/30 bg-lime/10 px-3 py-1 rounded">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Anatomy-First Fitness Platform</span>
              </div>

              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.06] text-ink-primary">
                Build Strength. Move Better.{" "}
                <span className="text-lime">Become Stronger.</span>
              </h1>

              <p className="text-base sm:text-lg text-ink-secondary max-w-2xl leading-relaxed">
                Discover exercises, build personalized workouts, and track your fitness journey with
                one powerful platform. Click any muscle on the body map below to get started.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Button to="/exercises" variant="primary" size="lg">
                  Explore Exercises
                  <ArrowRight className="w-4 h-4" />
                </Button>
                <Button to="/workout-generator" variant="secondary" size="lg">
                  Generate My Workout
                </Button>
                <Button to="/shop" variant="outline" size="lg">
                  Shop Supplements
                </Button>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border max-w-lg">
                <div>
                  <p className="font-display font-bold text-2xl text-ink-primary">
                    {EXERCISES_DATA.length}
                  </p>
                  <p className="text-xs text-ink-secondary mt-0.5">Guided Exercises</p>
                </div>
                <div>
                  <p className="font-display font-bold text-2xl text-ink-primary">11</p>
                  <p className="text-xs text-ink-secondary mt-0.5">Muscle Groups</p>
                </div>
                <div>
                  <p className="font-display font-bold text-2xl text-ink-primary">8</p>
                  <p className="text-xs text-ink-secondary mt-0.5">Equipment Filters</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <div className="relative bg-surface border border-border rounded-md overflow-hidden shadow-panel aspect-[3/4] max-w-md mx-auto">
                <img
                  src="/images/coach-back-photo.jpeg"
                  alt="Coach Abhi flexing during a gym training session"
                  className="home-hero-image absolute inset-0 w-full h-full object-cover object-top"
                />

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-canvas via-canvas/90 to-transparent px-5 pt-24 pb-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-lime">
                    Your training partner
                  </p>
                  <h2 className="font-display font-extrabold text-2xl text-ink-primary mt-1">
                    Train with Abhi
                  </h2>
                  <p className="max-w-sm text-xs text-ink-secondary leading-relaxed mt-1.5">
                    Join me for calisthenics, gym transformation training, yoga & more.
                  </p>
                  <div className="flex justify-end mt-4">
                    <Link
                      to="/workout-generator"
                      className="text-xs font-semibold px-3.5 py-2 rounded bg-lime text-canvas hover:bg-lime-hover transition-colors"
                    >
                      Start a plan
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* C. Interactive Muscle Map Section (MuscleWiki-inspired core experience) */}
      <section id="muscle-map" className="border-b border-border bg-surface/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-lime">
                Interactive Anatomy Explorer
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight">
                Select a Muscle to Train
              </h2>
              <p className="text-sm sm:text-base text-ink-secondary max-w-2xl">
                Toggle front/back anatomy or male/female silhouettes, click any muscle group, and
                filter by the equipment you have available.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Male / Female Switch */}
              <div
                className="inline-flex bg-surface border border-border rounded p-1"
                role="group"
                aria-label="Anatomy model"
              >
                {["male", "female"].map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => handleGenderChange(option)}
                    className={`px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider rounded transition-colors ${
                      gender === option
                        ? "bg-lime text-canvas"
                        : "text-ink-secondary hover:text-ink-primary"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>

              {/* Front / Back Switch */}
              <div
                className="inline-flex bg-surface border border-border rounded p-1"
                role="group"
                aria-label="Body view"
              >
                {["front", "back"].map((view) => (
                  <button
                    key={view}
                    type="button"
                    onClick={() => setSide(view)}
                    className={`px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider rounded transition-colors ${
                      side === view
                        ? "bg-surface-elevated text-lime border border-border-strong"
                        : "text-ink-secondary hover:text-ink-primary"
                    }`}
                  >
                    {view} View
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Interactive SVG Map + Muscle Selector Chips */}
            <div className="lg:col-span-5 bg-surface border border-border rounded-md p-6">
              <MuscleMap
                gender={gender}
                side={side}
                selectedMuscle={selectedMuscle}
                onSelect={handleSelectMuscle}
              />

              <div className="mt-6 pt-5 border-t border-border">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-secondary mb-3">
                  Quick Muscle Selection
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {MUSCLE_CATEGORIES.map((muscle) => {
                    const active = selectedMuscle === muscle.id;
                    return (
                      <button
                        key={muscle.id}
                        type="button"
                        onClick={() => handleSelectMuscle(muscle.id)}
                        className={`px-2.5 py-1.5 rounded text-xs font-medium border transition-colors ${
                          active
                            ? "bg-lime text-canvas border-lime font-semibold"
                            : "bg-canvas text-ink-secondary border-border hover:border-border-strong hover:text-ink-primary"
                        }`}
                      >
                        {muscle.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right: Matching Exercises & Equipment Filter */}
            <div className="lg:col-span-7 space-y-6">
              <div className="bg-surface border border-border rounded-md p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-lime">
                      Target Muscle Group
                    </span>
                    <h3 className="font-display font-bold text-2xl text-ink-primary mt-0.5">
                      {activeMuscleMeta.label} Exercises
                    </h3>
                    <p className="text-sm text-ink-secondary mt-1">{activeMuscleMeta.summary}</p>
                  </div>
                  <Button
                    to={`/exercises?muscle=${encodeURIComponent(selectedMuscle === "Traps" ? "Back" : selectedMuscle)}`}
                    variant="outline"
                    size="sm"
                  >
                    Open Full Library
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Button>
                </div>

                <div className="pt-3 border-t border-border">
                  <p className="text-xs text-ink-secondary mb-2.5 font-medium">
                    Filter by equipment:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {["All", ...EQUIPMENT_LIST].map((eq) => (
                      <button
                        key={eq}
                        type="button"
                        onClick={() => setSelectedEquipment(eq)}
                        className={`px-2.5 py-1 rounded text-xs font-medium border transition-colors ${
                          selectedEquipment === eq
                            ? "border-lime bg-lime/15 text-lime"
                            : "border-border bg-canvas text-ink-secondary hover:text-ink-primary"
                        }`}
                      >
                        {eq === "Smith machine" ? "Smith" : eq}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {matchingExercises.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {matchingExercises.slice(0, 4).map((exercise) => (
                    <ExerciseCard
                      key={exercise.id}
                      exercise={exercise}
                      isFavorite={favorites.includes(exercise.id)}
                      onToggleFavorite={toggleFavorite}
                    />
                  ))}
                </div>
              ) : (
                <div className="bg-surface border border-border rounded-md p-8 text-center space-y-3">
                  <p className="font-display font-semibold text-base">
                    No {selectedMuscle} exercises matched "{selectedEquipment}"
                  </p>
                  <p className="text-sm text-ink-secondary">
                    Reset the equipment filter to view all exercises targeting {selectedMuscle}.
                  </p>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setSelectedEquipment("All")}
                  >
                    Show All {selectedMuscle} Exercises
                  </Button>
                </div>
              )}

              {matchingExercises.length > 4 && (
                <div className="flex justify-end">
                  <Link
                    to={`/exercises?muscle=${encodeURIComponent(selectedMuscle === "Traps" ? "Back" : selectedMuscle)}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-lime hover:text-lime-hover"
                  >
                    View all {matchingExercises.length} {selectedMuscle} exercises
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* D. Popular Exercise Categories */}
      <section className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-lime">
                Browse By Focus
              </p>
              <h2 className="font-display font-extrabold text-3xl tracking-tight mt-1">
                Popular Exercise Categories
              </h2>
            </div>
            <Link
              to="/exercises"
              className="text-sm font-semibold text-lime hover:text-lime-hover inline-flex items-center gap-1"
            >
              All Exercises
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {POPULAR_CATEGORIES.map((cat) => {
              const Icon = categoryIcons[cat.id] || Dumbbell;
              return (
                <Link
                  key={cat.id}
                  to={`/exercises?${cat.query}`}
                  className="bg-surface border border-border hover:border-lime/60 rounded-md p-5 flex flex-col justify-between gap-4 transition-colors group"
                >
                  <div className="w-10 h-10 rounded bg-canvas border border-border flex items-center justify-center text-lime group-hover:bg-lime group-hover:text-canvas transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-ink-primary group-hover:text-lime transition-colors">
                      {cat.title}
                    </h3>
                    <p className="text-xs text-ink-secondary mt-1">{cat.countLabel}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* E. Featured Workouts */}
      <section className="border-b border-border bg-surface/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-lime">
                Structured Programs
              </p>
              <h2 className="font-display font-extrabold text-3xl tracking-tight mt-1">
                Featured Workout Splits
              </h2>
            </div>
            <Button to="/workouts" variant="secondary" size="sm">
              Explore All Splits
              <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURED_WORKOUTS.map((workout) => (
              <WorkoutCard key={workout.id} workout={workout} />
            ))}
          </div>
        </div>
      </section>

      {/* F. Fitness Tools */}
      <section className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-lime">
                Precision Metrics
              </p>
              <h2 className="font-display font-extrabold text-3xl tracking-tight mt-1">
                Fitness Calculators
              </h2>
              <p className="text-sm text-ink-secondary mt-1">
                Estimate energy needs, protein targets, and working training percentages.
              </p>
            </div>
            <Button to="/calculators" variant="outline" size="sm">
              Open All Calculators
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {calculatorShortcuts.map((tool) => {
              const Icon = tool.icon;
              return (
                <Link
                  key={tool.id}
                  to={`/calculators#${tool.id}`}
                  className="bg-surface border border-border hover:border-border-strong rounded-md p-5 flex items-start gap-4 transition-colors group"
                >
                  <div className="w-10 h-10 rounded bg-canvas border border-border flex items-center justify-center text-lime shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-display font-bold text-base text-ink-primary group-hover:text-lime transition-colors">
                      {tool.title}
                    </h3>
                    <p className="text-xs text-ink-secondary leading-relaxed">{tool.desc}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* G. Why FitWithAbhi */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-lime">
                Why FitWithAbhi
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight">
                Built for Clarity on the Gym Floor.
              </h2>
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                No cluttered feeds or guesswork. Pick a muscle, learn clean form, generate a
                schedule that fits your week, and log every kilo lifted.
              </p>
              <div className="pt-2">
                <Button to="/register" variant="primary">
                  <UserCheck className="w-4 h-4" />
                  Create Free Account
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-border border border-border rounded-md bg-surface">
              {whyPoints.map((item) => (
                <div key={item.title} className="p-5 flex items-start gap-3.5">
                  <CheckCircle2 className="w-5 h-5 text-lime shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display font-bold text-base text-ink-primary">
                      {item.title}
                    </h3>
                    <p className="text-sm text-ink-secondary mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
