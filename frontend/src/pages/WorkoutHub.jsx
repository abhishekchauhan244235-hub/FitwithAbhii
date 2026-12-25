import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Dumbbell, RefreshCw, Save, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import MuscleMap from "../components/MuscleMap";
import { useAuth } from "../context/AuthContext";
import { EXERCISES_DATA, MUSCLE_CATEGORIES } from "../data/exercisesData";
import api from "../services/api";

const goals = [
  ["BULKING", "Build muscle", "More volume · 8–12 reps"],
  ["STRENGTH", "Build strength", "Heavy compounds · 4–6 reps"],
  ["CUTTING", "Lean down", "Steady effort · 10–15 reps"],
  ["MAINTAINING", "Stay consistent", "Balanced training · 8–12 reps"],
];

const goalNames = { BULKING: "Build muscle", STRENGTH: "Build strength", CUTTING: "Lean down", MAINTAINING: "Stay consistent" };

function WorkoutHub() {
  const { isAuthenticated } = useAuth();
  const [goal, setGoal] = useState("BULKING");
  const [muscle, setMuscle] = useState("Chest");
  const [gender, setGender] = useState("male");
  const [recommendations, setRecommendations] = useState([]);
  const [recommendationError, setRecommendationError] = useState("");
  const [savedNotice, setSavedNotice] = useState("");
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    let active = true;
    api.get("/v1/workouts/recommendations", { params: { goal } })
      .then(({ data }) => { if (active) { setRecommendations(data.products || []); setRecommendationError(""); } })
      .catch((error) => { if (active) setRecommendationError(error.message); });
    return () => { active = false; };
  }, [goal]);

  const routine = useMemo(() => {
    const targetMuscle = muscle === "Traps" ? "Back" : muscle;
    const candidates = EXERCISES_DATA.filter((exercise) => exercise.muscleGroup === targetMuscle);
    const shift = refresh % Math.max(candidates.length, 1);
    const selected = [...candidates.slice(shift), ...candidates.slice(0, shift)].slice(0, 4);
    const prescription = goal === "STRENGTH" ? { sets: 4, reps: "4–6" } : goal === "CUTTING" ? { sets: 3, reps: "12–15" } : { sets: 4, reps: "8–12" };
    return selected.map((exercise) => ({ ...exercise, ...prescription }));
  }, [goal, muscle, refresh]);
  const exerciseGuideMuscle = muscle === "Traps" ? "Back" : muscle;

  const savePlan = async () => {
    setSavedNotice("");
    try {
      if (isAuthenticated) {
        await api.post("/v1/workouts", {
          name: `${goalNames[goal]} · ${muscle} day`,
          goal,
          days: [{ title: `${muscle} workout`, exercises: routine }],
        });
        setSavedNotice("Workout saved to your account.");
      } else {
        const saved = JSON.parse(localStorage.getItem("fitwithabhi_saved_plans") || "[]");
        localStorage.setItem("fitwithabhi_saved_plans", JSON.stringify([
          { id: `fwa-${Date.now()}`, goal, muscle, exercises: routine, createdAt: new Date().toISOString() },
          ...saved,
        ].slice(0, 10)));
        setSavedNotice("Workout saved in this browser. Sign in to sync plans to your account.");
      }
    } catch (error) {
      setSavedNotice(error.message);
    }
  };

  return (
    <main className="storefront workout-hub">
      <section className="workout-hero">
        <div><span className="eyebrow"><Sparkles size={14} /> YOUR TRAINING, YOUR CALL</span><h1>Make a plan.<br /><span>Make it count.</span></h1><p>Choose your goal, target a muscle, and get a focused session you can take straight to the gym.</p></div>
        <div className="workout-hero-shape"><Dumbbell size={82} strokeWidth={1} /></div>
      </section>
      <section className="goal-picker">
        <div className="section-title-row"><div><span className="eyebrow">01 / YOUR DIRECTION</span><h2>What are you working toward?</h2></div></div>
        <div className="goal-card-grid">
          {goals.map(([value, title, caption]) => <button type="button" key={value} className={`goal-card ${goal === value ? "selected" : ""}`} onClick={() => setGoal(value)} aria-pressed={goal === value}><span className="goal-check">{goal === value ? "✓" : value.slice(0, 2)}</span><strong>{title}</strong><small>{caption}</small></button>)}
        </div>
      </section>
      <section className="workout-builder-grid">
        <div className="muscle-picker-panel">
          <div className="section-title-row"><div><span className="eyebrow">02 / PICK YOUR FOCUS</span><h2>Choose a muscle group.</h2></div></div>
          <div className="anatomy-controls">
            <div className="segmented-control" role="group" aria-label="Anatomy model">
              <button type="button" className={gender === "male" ? "selected" : ""} aria-pressed={gender === "male"} onClick={() => setGender("male")}>Male</button>
              <button type="button" className={gender === "female" ? "selected" : ""} aria-pressed={gender === "female"} onClick={() => setGender("female")}>Female</button>
            </div>
          </div>
          <div className="anatomy-view-grid">
            {["front", "back"].map((view) => (
              <div className="anatomy-view-card" key={view}>
                <h3>{view} view</h3>
                <MuscleMap gender={gender} side={view} selectedMuscle={muscle} onSelect={setMuscle} lineArt showStatus={false} />
              </div>
            ))}
          </div>
          <div className="muscle-chip-list">{MUSCLE_CATEGORIES.map((item) => <button type="button" key={item.id} className={muscle === item.id ? "selected" : ""} aria-pressed={muscle === item.id} onClick={() => setMuscle(item.id)}>{item.label}</button>)}</div>
        </div>
        <div className="routine-panel">
          <div className="routine-heading"><div><span className="eyebrow">03 / YOUR EXERCISE ROADMAP</span><h2>{muscle} day</h2><p>{goalNames[goal]} · about {Math.max(25, routine.length * 9 + 8)} minutes</p></div><span className="routine-count">{routine.length} MOVES</span></div>
          <div className="routine-list">{routine.map((exercise, index) => <article key={exercise.id} className="routine-item"><span className="routine-index">{String(index + 1).padStart(2, "0")}</span><div><h3><Link to={`/exercises/${exercise.slug}`}>{exercise.name}</Link></h3><span>{exercise.equipment} <i /> {exercise.difficulty}</span></div><strong>{exercise.sets} × {exercise.reps}</strong></article>)}</div>
          {!routine.length && <p className="routine-empty">No exercises in this group yet. Try another muscle.</p>}
          <div className="routine-actions"><button type="button" onClick={() => setRefresh((value) => value + 1)}><RefreshCw size={16} /> Regenerate</button><button type="button" onClick={savePlan}><Save size={16} /> Save workout</button><Link to={`/exercises?muscle=${encodeURIComponent(exerciseGuideMuscle)}`}>Exercise guide <ArrowRight size={15} /></Link></div>
          {savedNotice && <p className="saved-workout-notice" role="status">{savedNotice}</p>}
          <div className="supplement-stack"><div className="stack-heading"><div><span className="eyebrow">COMPLETE YOUR ROUTINE</span><h3>Suggested for your goal</h3></div><Link to="/shop">Shop all <ArrowRight size={14} /></Link></div>
            {recommendationError ? <p className="stack-error">Supplements couldn’t load: {recommendationError}</p> : recommendations.length ? recommendations.slice(0, 3).map((product) => <Link key={product._id} to={`/shop?category=${product.category}`} className="stack-product"><span className="stack-product-icon">FWA</span><span><strong>{product.name}</strong><small>{product.category.replaceAll("_", " ")}{product.saleTag ? ` · ${product.saleTag}` : ""}</small></span><ArrowRight size={15} /></Link>) : <p className="stack-error">No product recommendations available yet. Seed the product catalog to see suggested stacks.</p>}
          </div>
        </div>
      </section>
    </main>
  );
}

export default WorkoutHub;
