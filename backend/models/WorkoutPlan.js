import mongoose from "mongoose";

const workoutPlanSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    name: { type: String, required: true, trim: true },
    goal: { type: String, enum: ["BULKING", "STRENGTH", "CUTTING", "MAINTAINING"], required: true },
    days: { type: [mongoose.Schema.Types.Mixed], default: [] },
  },
  { timestamps: true }
);

const WorkoutPlan = mongoose.model("WorkoutPlan", workoutPlanSchema);
export default WorkoutPlan;
