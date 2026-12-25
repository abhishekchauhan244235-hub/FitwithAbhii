import { Activity, LogOut, Menu, ShoppingBag, User, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Button from "./Button";
import { useCart } from "../context/CartContext";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Workout Hub", to: "/workout" },
  { label: "Shop", to: "/shop" },
  { label: "Exercises", to: "/exercises" },
  { label: "Workouts", to: "/workouts" },
  { label: "Workout Generator", to: "/workout-generator" },
  { label: "Tracker", to: "/tracker" },
  { label: "Calculators", to: "/calculators" },
  { label: "Progress", to: "/progress" },
];

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-40 bg-canvas/95 backdrop-blur border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link
          to="/"
          className="flex items-center gap-2.5 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-lime rounded"
        >
          <span className="w-8 h-8 rounded bg-lime text-canvas flex items-center justify-center">
            <Activity className="w-4 h-4 stroke-[2.5]" />
          </span>
          <span className="font-display font-extrabold text-lg tracking-tight text-ink-primary">
            Fit With <span className="text-lime">Abhi</span>
          </span>
        </Link>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `px-3 py-2 rounded text-sm font-medium transition-colors ${
                  isActive
                    ? "text-lime bg-surface"
                    : "text-ink-secondary hover:text-ink-primary hover:bg-surface/60"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <Link to="/cart" className="nav-cart" aria-label={`Shopping bag, ${itemCount} items`}>
            <ShoppingBag className="w-4 h-4" /><span>Bag</span><b>{itemCount}</b>
          </Link>
          {isAuthenticated ? (
            <>
              <Button to="/profile" variant="secondary" size="sm">
                <User className="w-3.5 h-3.5 text-lime" />
                <span>{user?.name?.split(" ")[0] || "Profile"}</span>
              </Button>
              <button
                type="button"
                onClick={handleLogout}
                className="p-2 text-ink-secondary hover:text-ink-primary rounded border border-border hover:border-border-strong transition-colors"
                aria-label="Log out"
                title="Log out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </>
          ) : (
            <>
              <Button to="/login" variant="ghost" size="sm">
                Log in
              </Button>
              <Button to="/register" variant="primary" size="sm">
                Join Free
              </Button>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="lg:hidden p-2 rounded border border-border text-ink-primary hover:border-border-strong"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-border bg-surface px-4 py-4 space-y-2">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-2.5 rounded text-sm font-medium ${
                    isActive
                      ? "bg-canvas text-lime border border-border"
                      : "text-ink-secondary hover:text-ink-primary hover:bg-canvas/50"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="pt-3 border-t border-border flex items-center gap-2">
            <Button to="/cart" variant="secondary" size="sm" className="flex-1" onClick={() => setMobileOpen(false)}>
              <ShoppingBag className="w-4 h-4" /> Bag ({itemCount})
            </Button>
            {isAuthenticated ? (
              <>
                <Button
                  to="/profile"
                  variant="secondary"
                  size="sm"
                  className="flex-1"
                  onClick={() => setMobileOpen(false)}
                >
                  <User className="w-4 h-4 text-lime" />
                  Profile
                </Button>
                <Button variant="outline" size="sm" onClick={handleLogout}>
                  Log out
                </Button>
              </>
            ) : (
              <>
                <Button
                  to="/login"
                  variant="secondary"
                  size="sm"
                  className="flex-1"
                  onClick={() => setMobileOpen(false)}
                >
                  Log in
                </Button>
                <Button
                  to="/register"
                  variant="primary"
                  size="sm"
                  className="flex-1"
                  onClick={() => setMobileOpen(false)}
                >
                  Register
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
