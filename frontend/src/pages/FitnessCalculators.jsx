import { AlertCircle } from "lucide-react";
import { useMemo, useState } from "react";

const activityMultipliers = [
  { label: "Sedentary (desk job, little exercise)", value: 1.2 },
  { label: "Lightly active (1–3 days/week)", value: 1.375 },
  { label: "Moderately active (3–5 days/week)", value: 1.55 },
  { label: "Very active (6–7 days/week)", value: 1.725 },
  { label: "Athlete (2x/day intense training)", value: 1.9 },
];

function FitnessCalculators() {
  const [gender, setGender] = useState("male");
  const [age, setAge] = useState(25);
  const [weightKg, setWeightKg] = useState(74);
  const [heightCm, setHeightCm] = useState(176);
  const [activity, setActivity] = useState(1.55);
  const [goalDelta, setGoalDelta] = useState(0); // -400 cut, 0 maintain, +300 bulk

  const [liftWeight, setLiftWeight] = useState(80);
  const [liftReps, setLiftReps] = useState(6);

  const metrics = useMemo(() => {
    const hMeters = Math.max(1.2, heightCm / 100);
    const bmi = weightKg / (hMeters * hMeters);
    let bmiCategory = "Normal weight";
    if (bmi < 18.5) bmiCategory = "Underweight";
    else if (bmi >= 25 && bmi < 30) bmiCategory = "Overweight";
    else if (bmi >= 30) bmiCategory = "Obesity";

    const bmr =
      10 * weightKg + 6.25 * heightCm - 5 * age + (gender === "male" ? 5 : -161);
    const tdee = bmr * activity;
    const dailyCalories = Math.max(1200, Math.round(tdee + goalDelta));

    // Macro split: 2.0g/kg protein, 25% calories fat, remainder carbs
    const proteinGrams = Math.round(weightKg * 2.0);
    const fatGrams = Math.round((dailyCalories * 0.25) / 9);
    const remainingCals = Math.max(0, dailyCalories - proteinGrams * 4 - fatGrams * 9);
    const carbGrams = Math.round(remainingCals / 4);

    // Epley 1RM formula
    const oneRm = liftReps <= 1 ? liftWeight : liftWeight * (1 + liftReps / 30);

    return {
      bmi: bmi.toFixed(1),
      bmiCategory,
      bmr: Math.round(bmr),
      tdee: Math.round(tdee),
      dailyCalories,
      proteinGrams,
      fatGrams,
      carbGrams,
      oneRm: Math.round(oneRm),
    };
  }, [activity, age, gender, goalDelta, heightCm, liftReps, liftWeight, weightKg]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="border-b border-border pb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-lime">
          Training & Nutrition Math
        </p>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight mt-1">
          Fitness Calculators
        </h1>
        <p className="text-sm text-ink-secondary mt-1.5">
          Calculate BMI, BMR, TDEE, daily calorie goals, macro targets, and estimated One Rep Max.
        </p>
      </div>

      {/* Body & Nutrition Inputs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 bg-surface border border-border rounded-md p-6 space-y-4">
          <h2 className="font-display font-bold text-lg">Your Metrics</h2>

          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <label className="block text-xs text-ink-secondary mb-1">Sex (BMR Formula)</label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="w-full h-10 px-3 bg-canvas border border-border rounded"
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
            <div>
              <label className="block text-xs text-ink-secondary mb-1">Age (years)</label>
              <input
                type="number"
                min={14}
                max={95}
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
                className="w-full h-10 px-3 bg-canvas border border-border rounded"
              />
            </div>
            <div>
              <label className="block text-xs text-ink-secondary mb-1">Weight (kg)</label>
              <input
                type="number"
                min={35}
                max={250}
                value={weightKg}
                onChange={(e) => setWeightKg(Number(e.target.value))}
                className="w-full h-10 px-3 bg-canvas border border-border rounded"
              />
            </div>
            <div>
              <label className="block text-xs text-ink-secondary mb-1">Height (cm)</label>
              <input
                type="number"
                min={120}
                max={230}
                value={heightCm}
                onChange={(e) => setHeightCm(Number(e.target.value))}
                className="w-full h-10 px-3 bg-canvas border border-border rounded"
              />
            </div>
          </div>

          <div className="text-sm">
            <label className="block text-xs text-ink-secondary mb-1">Activity Level</label>
            <select
              value={activity}
              onChange={(e) => setActivity(Number(e.target.value))}
              className="w-full h-10 px-3 bg-canvas border border-border rounded"
            >
              {activityMultipliers.map((a) => (
                <option key={a.value} value={a.value}>{a.label}</option>
              ))}
            </select>
          </div>

          <div className="text-sm">
            <label className="block text-xs text-ink-secondary mb-1">Calorie Target Goal</label>
            <select
              value={goalDelta}
              onChange={(e) => setGoalDelta(Number(e.target.value))}
              className="w-full h-10 px-3 bg-canvas border border-border rounded"
            >
              <option value={-400}>Fat Loss (-400 kcal/day)</option>
              <option value={0}>Maintenance (0 kcal)</option>
              <option value={300}>Lean Muscle Gain (+300 kcal/day)</option>
            </select>
          </div>
        </div>

        {/* Results Grid */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div id="bmi" className="bg-surface border border-border rounded-md p-5 space-y-1.5">
            <span className="text-xs uppercase tracking-wider text-lime font-semibold">1. BMI Calculator</span>
            <p className="font-display font-extrabold text-3xl">{metrics.bmi}</p>
            <p className="text-xs text-ink-secondary">
              Category: <strong className="text-ink-primary">{metrics.bmiCategory}</strong>. BMI does not distinguish lean muscle mass from body fat.
            </p>
          </div>

          <div id="bmr" className="bg-surface border border-border rounded-md p-5 space-y-1.5">
            <span className="text-xs uppercase tracking-wider text-lime font-semibold">2. BMR Calculator</span>
            <p className="font-display font-extrabold text-3xl">{metrics.bmr} kcal</p>
            <p className="text-xs text-ink-secondary">
              Mifflin-St Jeor estimate of calories burned per day at complete rest.
            </p>
          </div>

          <div id="tdee" className="bg-surface border border-border rounded-md p-5 space-y-1.5">
            <span className="text-xs uppercase tracking-wider text-lime font-semibold">3. TDEE Calculator</span>
            <p className="font-display font-extrabold text-3xl">{metrics.tdee} kcal</p>
            <p className="text-xs text-ink-secondary">
              Estimated total daily energy expenditure including weekly activity.
            </p>
          </div>

          <div id="calories" className="bg-surface border border-border rounded-md p-5 space-y-1.5">
            <span className="text-xs uppercase tracking-wider text-lime font-semibold">4. Daily Calorie Target</span>
            <p className="font-display font-extrabold text-3xl">{metrics.dailyCalories} kcal</p>
            <p className="text-xs text-ink-secondary">
              Adjusted target based on your selected fat-loss, maintenance, or muscle-gain goal.
            </p>
          </div>

          <div id="macros" className="sm:col-span-2 bg-surface border border-border rounded-md p-5 space-y-3">
            <span className="text-xs uppercase tracking-wider text-lime font-semibold">
              5. Protein, Carbohydrate & Fat Calculator
            </span>
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-canvas border border-border rounded p-3">
                <p className="text-xs text-ink-secondary">Protein</p>
                <p className="font-display font-bold text-2xl text-lime">{metrics.proteinGrams}g</p>
              </div>
              <div className="bg-canvas border border-border rounded p-3">
                <p className="text-xs text-ink-secondary">Carbohydrates</p>
                <p className="font-display font-bold text-2xl">{metrics.carbGrams}g</p>
              </div>
              <div className="bg-canvas border border-border rounded p-3">
                <p className="text-xs text-ink-secondary">Fats</p>
                <p className="font-display font-bold text-2xl">{metrics.fatGrams}g</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 6. One Rep Max Calculator */}
      <section id="one-rm" className="bg-surface border border-border rounded-md p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs uppercase tracking-wider text-lime font-semibold">
              6. One Rep Max (1RM) Calculator
            </span>
            <h2 className="font-display font-bold text-xl mt-0.5">
              Estimated Max Lift: <span className="text-lime">{metrics.oneRm} kg</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-3 text-sm">
            <div>
              <label className="block text-xs text-ink-secondary mb-1">Lift Weight (kg)</label>
              <input
                type="number"
                min={5}
                max={500}
                value={liftWeight}
                onChange={(e) => setLiftWeight(Number(e.target.value))}
                className="w-32 h-10 px-3 bg-canvas border border-border rounded"
              />
            </div>
            <div>
              <label className="block text-xs text-ink-secondary mb-1">Completed Reps</label>
              <input
                type="number"
                min={1}
                max={20}
                value={liftReps}
                onChange={(e) => setLiftReps(Number(e.target.value))}
                className="w-28 h-10 px-3 bg-canvas border border-border rounded"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-border text-xs">
          {[90, 85, 80, 70].map((pct) => (
            <div key={pct} className="bg-canvas border border-border rounded p-3">
              <span className="text-ink-secondary">{pct}% of 1RM</span>
              <p className="font-display font-bold text-lg text-ink-primary mt-0.5">
                {Math.round((metrics.oneRm * pct) / 100)} kg
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className="bg-surface border border-border rounded-md p-4 flex items-start gap-3 text-xs text-ink-secondary">
        <AlertCircle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
        <p>
          Health Disclaimer: All calculator outputs use standard fitness equations (Mifflin-St Jeor
          and Epley) as educational estimates only and do not constitute medical or nutritional advice.
        </p>
      </div>
    </div>
  );
}

export default FitnessCalculators;
