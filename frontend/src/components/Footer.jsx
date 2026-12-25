import { Activity, Instagram, Mail, MapPin, Youtube } from "lucide-react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-surface border-t border-border mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="w-8 h-8 rounded bg-lime text-canvas flex items-center justify-center">
                <Activity className="w-4 h-4 stroke-[2.5]" />
              </span>
              <span className="font-display font-extrabold text-lg tracking-tight">
                Fit With <span className="text-lime">Abhi</span>
              </span>
            </Link>
            <p className="text-sm text-ink-secondary leading-relaxed">
              Intentional workout plans, movement guidance, and performance essentials made for real training days.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://www.instagram.com/fit_with_abhii0/"
                target="_blank"
                rel="noreferrer"
                aria-label="FitWithAbhi on Instagram"
                className="p-2 rounded border border-border text-ink-secondary hover:text-lime hover:border-lime/50 transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/916395905287"
                target="_blank"
                rel="noreferrer"
                aria-label="Contact FitWithAbhi on WhatsApp"
                className="p-2 rounded border border-border text-ink-secondary hover:text-lime hover:border-lime/50 transition-colors"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" className="w-4 h-4" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.694.626.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.999-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.002-5.45 4.438-9.884 9.89-9.884 2.64.001 5.12 1.03 6.983 2.894a9.82 9.82 0 0 1 2.89 6.99c-.002 5.45-4.438 9.885-9.89 9.885m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.333.158 11.89c0 2.096.547 4.143 1.588 5.946L.057 24l6.335-1.662a11.87 11.87 0 0 0 5.655 1.437h.005c6.554 0 11.89-5.333 11.893-11.89a11.82 11.82 0 0 0-3.481-8.397Z" />
                </svg>
              </a>
              <a
                href="https://www.youtube.com/@FIT_WITH_ABHII"
                target="_blank"
                rel="noreferrer"
                aria-label="FitWithAbhi on YouTube"
                className="p-2 rounded border border-border text-ink-secondary hover:text-lime hover:border-lime/50 transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-ink-primary mb-4">
              Platform
            </h3>
            <ul className="space-y-2.5 text-sm text-ink-secondary">
              <li><Link to="/exercises" className="hover:text-lime transition-colors">Exercise Library</Link></li>
              <li><Link to="/workout" className="hover:text-lime transition-colors">Interactive Workout Hub</Link></li>
              <li><Link to="/shop" className="hover:text-lime transition-colors">Performance Shop</Link></li>
              <li><Link to="/cart" className="hover:text-lime transition-colors">Your Bag</Link></li>
              <li><Link to="/workouts" className="hover:text-lime transition-colors">Workout Splits</Link></li>
              <li><Link to="/workout-generator" className="hover:text-lime transition-colors">Workout Generator</Link></li>
              <li><Link to="/tracker" className="hover:text-lime transition-colors">Workout Tracker</Link></li>
              <li><Link to="/progress" className="hover:text-lime transition-colors">Progress Analytics</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-ink-primary mb-4">
              Calculators & Muscles
            </h3>
            <ul className="space-y-2.5 text-sm text-ink-secondary">
              <li><Link to="/calculators#bmi" className="hover:text-lime transition-colors">BMI & BMR Calculator</Link></li>
              <li><Link to="/calculators#tdee" className="hover:text-lime transition-colors">TDEE & Calorie Planner</Link></li>
              <li><Link to="/calculators#macros" className="hover:text-lime transition-colors">Macro Calculator</Link></li>
              <li><Link to="/calculators#one-rm" className="hover:text-lime transition-colors">One Rep Max (1RM)</Link></li>
              <li><Link to="/exercises?muscle=Chest" className="hover:text-lime transition-colors">Chest & Back Guides</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-ink-primary mb-4">
              Contact
            </h3>
            <div className="flex items-center gap-2.5 text-sm text-ink-secondary">
              <Mail className="w-4 h-4 text-lime shrink-0" />
              <a href="mailto:coach@fitwithabhi.com" className="hover:text-lime transition-colors">
                coach@fitwithabhi.com
              </a>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-ink-secondary">
              <MapPin className="w-4 h-4 text-lime shrink-0" />
              <span>Performance Studio, India</span>
            </div>
            <p className="text-xs text-ink-muted leading-relaxed pt-2">
              Training calculations and exercise notes are for educational fitness planning and do
              not constitute medical advice.
            </p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-muted">
          <span>© {new Date().getFullYear()} Fit With Abhi. All rights reserved.</span>
          <span>Built with discipline — Fit With Abhi</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
