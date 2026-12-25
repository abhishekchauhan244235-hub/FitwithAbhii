import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { ApiError } from "../utils/ApiResponse.js";

const createToken = (user) => {
  if (!process.env.JWT_SECRET) throw new ApiError(500, "JWT_SECRET is not configured.");
  return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });
};

const publicUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  fitnessGoal: user.fitnessGoal,
});

export const signup = async (req, res, next) => {
  try {
    const { name, email, password, fitnessGoal } = req.body;
    if (!name?.trim() || !email?.trim() || !password) throw new ApiError(400, "Name, email, and password are required.");
    if (password.length < 8) throw new ApiError(400, "Password must be at least 8 characters.");
    const normalizedEmail = email.trim().toLowerCase();
    if (await User.exists({ email: normalizedEmail })) throw new ApiError(409, "An account with that email already exists.");
    const allowedGoals = ["BULKING", "STRENGTH", "CUTTING", "MAINTAINING"];
    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password,
      ...(allowedGoals.includes(fitnessGoal) ? { fitnessGoal } : {}),
    });
    return res.status(201).json({ success: true, token: createToken(user), user: publicUser(user) });
  } catch (error) {
    if (error.code === 11000) return next(new ApiError(409, "An account with that email already exists."));
    return next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email?.trim() || !password) throw new ApiError(400, "Email and password are required.");
    const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+password");
    if (!user || !(await user.comparePassword(password))) throw new ApiError(401, "Email or password is incorrect.");
    return res.json({ success: true, token: createToken(user), user: publicUser(user) });
  } catch (error) {
    return next(error);
  }
};

export const currentUser = (req, res) =>
  res.json({ success: true, user: publicUser(req.user) });
