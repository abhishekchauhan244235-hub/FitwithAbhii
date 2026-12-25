import { useState } from "react";
import { Activity, ArrowRight, Eye, EyeOff, ShieldCheck } from "lucide-react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const goalOptions = [
  ["MAINTAINING", "Stay consistent"],
  ["BULKING", "Build muscle"],
  ["STRENGTH", "Get stronger"],
  ["CUTTING", "Lean down"],
];

function AuthPage() {
  const [params] = useSearchParams();
  const location = useLocation();
  const signupRoute = location.pathname === "/register" || location.pathname === "/signup";
  const [isSignup, setIsSignup] = useState(signupRoute || params.get("mode") === "signup");
  const [form, setForm] = useState({ name: "", email: "", password: "", fitnessGoal: "MAINTAINING" });
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      if (isSignup) await register(form);
      else await login(form.email, form.password);
      navigate(location.state?.from?.pathname || "/", { replace: true });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-panel">
        <Link to="/" className="auth-brand"><span><Activity size={19} /></span> Fit With <strong>Abhi</strong></Link>
        <div className="auth-intro">
          <span className="eyebrow">{isSignup ? "YOUR STRONGER STARTS HERE" : "WELCOME BACK"}</span>
          <h1>{isSignup ? <>Build the habit.<br /><span>Own the progress.</span></> : <>Good to see<br /><span>you again.</span></>}</h1>
          <p>{isSignup ? "Create your free account and make every training day count." : "Sign in to pick up right where your training left off."}</p>
        </div>
        <div className="auth-tabs" role="tablist" aria-label="Account access">
          <button type="button" className={!isSignup ? "active" : ""} onClick={() => { setIsSignup(false); setError(""); }}>Log in</button>
          <button type="button" className={isSignup ? "active" : ""} onClick={() => { setIsSignup(true); setError(""); }}>Create account</button>
        </div>
        <form className="auth-form" onSubmit={submit}>
          {isSignup && <label>Your name<input autoComplete="name" required maxLength={80} value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="What should we call you?" /></label>}
          <label>Email address<input type="email" autoComplete="email" required value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="you@example.com" /></label>
          <label><span className="auth-password-label"><span>Password</span>{!isSignup && <a href="mailto:coach@fitwithabhi.com?subject=Password%20reset%20request">Forgot password?</a>}</span><div className="password-field"><input type={showPassword ? "text" : "password"} autoComplete={isSignup ? "new-password" : "current-password"} minLength={8} required value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} placeholder="At least 8 characters" /><button type="button" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div></label>
          {isSignup && <label>Fitness goal<select value={form.fitnessGoal} onChange={(event) => setForm({ ...form, fitnessGoal: event.target.value })}>{goalOptions.map(([value, label]) => <option value={value} key={value}>{label}</option>)}</select></label>}
          {error && <p className="auth-error" role="alert">{error}</p>}
          <button type="submit" className="auth-submit" disabled={busy}>{busy ? "One moment…" : <>{isSignup ? "Create your account" : "Sign in"} <ArrowRight size={17} /></>}</button>
        </form>
        <p className="auth-privacy"><ShieldCheck size={15} /> Your details stay secure. We never share your information.</p>
        <p className="auth-terms">By continuing, you agree to train consistently and listen to your body.</p>
      </div>
      <aside className="auth-aside">
        <span className="auth-aside-kicker">FIT WITH ABHI · TRAINING SYSTEM</span>
        <div className="auth-aside-message"><span>SHOW UP.</span><span>GET STRONGER.</span><span className="accent-text">REPEAT.</span></div>
        <div className="auth-stat"><strong>01</strong><span>Small steps.<br />Serious momentum.</span></div>
        <div className="auth-aside-mark">FWA<span>®</span></div>
      </aside>
    </main>
  );
}

export default AuthPage;
