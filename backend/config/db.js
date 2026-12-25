import mongoose from "mongoose";

/**
 * Establishes and monitors the MongoDB connection via Mongoose.
 * Returns connection metadata without crashing the process if no local DB is running yet,
 * while logging explicit diagnostics so database readiness is always transparent.
 */
const connectDB = async () => {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    console.warn("[DB] MONGODB_URI is not defined in backend/.env");
    return { connected: false, reason: "MONGODB_URI not configured" };
  }

  try {
    mongoose.set("strictQuery", true);

    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });

    console.log(`[DB] MongoDB connected: ${conn.connection.host}/${conn.connection.name}`);
    return { connected: true, host: conn.connection.host, name: conn.connection.name };
  } catch (error) {
    console.error(`[DB] MongoDB connection failed: ${error.message}`);
    return { connected: false, reason: error.message };
  }
};

export const getDatabaseStatus = () => {
  const stateMap = {
    0: "disconnected",
    1: "connected",
    2: "connecting",
    3: "disconnecting",
  };
  const readyState = mongoose.connection.readyState;
  return {
    connected: readyState === 1,
    state: stateMap[readyState] || "unknown",
    host: mongoose.connection.host || null,
    name: mongoose.connection.name || null,
  };
};

export default connectDB;
