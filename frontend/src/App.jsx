import { lazy, Suspense } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import "./commerce.css";

const Home = lazy(() => import("./pages/Home"));
const ExerciseLibrary = lazy(() => import("./pages/ExerciseLibrary"));
const ExerciseDetails = lazy(() => import("./pages/ExerciseDetails"));
const WorkoutPlans = lazy(() => import("./pages/WorkoutPlans"));
const WorkoutGenerator = lazy(() => import("./pages/WorkoutGenerator"));
const WorkoutTracker = lazy(() => import("./pages/WorkoutTracker"));
const FitnessCalculators = lazy(() => import("./pages/FitnessCalculators"));
const ShopPage = lazy(() => import("./pages/ShopPage"));
const CartPage = lazy(() => import("./pages/CartPage"));
const AuthPage = lazy(() => import("./pages/AuthPage"));
const WorkoutHub = lazy(() => import("./pages/WorkoutHub"));
const AccountPage = lazy(() => import("./pages/AccountPage"));

function AppLayout() {
  const { pathname } = useLocation();
  const isAuthPage = ["/login", "/register", "/signup"].includes(pathname);
  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col bg-canvas text-ink-primary">
        {!isAuthPage && <Navbar />}
        <div className="flex-1">
          <Suspense fallback={<div className="catalog-loading"><span className="loading-spinner" /> Loading Fit With Abhi…</div>}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/exercises" element={<ExerciseLibrary />} />
              <Route path="/exercises/:slug" element={<ExerciseDetails />} />
              <Route path="/workouts" element={<WorkoutPlans />} />
              <Route path="/workout" element={<WorkoutHub />} />
              <Route path="/workout-generator" element={<WorkoutGenerator />} />
              <Route path="/tracker" element={<ProtectedRoute><WorkoutTracker /></ProtectedRoute>} />
              <Route path="/calculators" element={<FitnessCalculators />} />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/login" element={<AuthPage />} />
              <Route path="/register" element={<AuthPage />} />
              <Route path="/signup" element={<AuthPage />} />
              <Route path="/profile" element={<ProtectedRoute><AccountPage /></ProtectedRoute>} />
              <Route path="/progress" element={<Navigate to="/profile" replace />} />
              <Route path="*" element={<main className="not-found"><span className="eyebrow">404 · NOT FOUND</span><h1>This page missed a rep.</h1><p>Let’s get you back to something useful.</p><a href="/">Back home</a></main>} />
            </Routes>
          </Suspense>
        </div>
        {!isAuthPage && <Footer />}
      </div>
    </CartProvider>
  );
}

function App() {
  return <AuthProvider><AppLayout /></AuthProvider>;
}

export default App;
