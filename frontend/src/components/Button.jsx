import { Link } from "react-router-dom";

function Button({
  children,
  variant = "primary",
  size = "md",
  to,
  className = "",
  type = "button",
  ...props
}) {
  const base =
    "inline-flex items-center justify-center gap-2 font-semibold tracking-tight transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-canvas disabled:opacity-45 disabled:cursor-not-allowed rounded";

  const variants = {
    primary: "bg-lime text-canvas hover:bg-lime-hover",
    secondary: "bg-surface text-ink-primary border border-border hover:border-border-strong hover:bg-surface-elevated",
    outline: "bg-transparent text-ink-primary border border-border-strong hover:border-lime hover:text-lime",
    ghost: "bg-transparent text-ink-secondary hover:text-ink-primary hover:bg-surface",
  };

  const sizes = {
    sm: "h-9 px-3.5 text-xs",
    md: "h-11 px-5 text-sm",
    lg: "h-12 px-6 text-sm",
  };

  const classes = `${base} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}

export default Button;
