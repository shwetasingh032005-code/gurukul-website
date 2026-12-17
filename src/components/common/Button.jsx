import { Link } from "react-router-dom";

const variantClasses = {
  primary:
    "bg-[#252B59] text-white hover:bg-[#394477] border border-[#252B59] hover:border-[#394477] shadow-sm hover:shadow-md",
  secondary:
    "bg-[#D6AD60] text-[#252B59] hover:bg-[#c89d4e] border border-[#D6AD60] shadow-sm hover:shadow-md",
  outline:
    "bg-transparent text-[#252B59] border-2 border-[#252B59] hover:bg-[#E9EAF6]",
  outlineLight:
    "bg-transparent text-white border-2 border-white/75 hover:bg-white/10 hover:border-white",
  ghost:
    "bg-[#E9EAF6] text-[#252B59] hover:bg-[#dce8de] border border-[#E0E2F0]",
};

const sizeClasses = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm sm:text-base",
  lg: "px-7 py-3.5 text-base",
};

export default function Button({
  children,
  to,
  href,
  variant = "primary",
  size = "md",
  className = "",
  target,
  rel,
  type = "button",
  onClick,
  disabled = false,
  ...props
}) {
  const baseClasses =
    "inline-flex items-center justify-center gap-2 rounded-lg font-semibold font-heading tracking-wide transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6AD60] focus-visible:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed";

  const combined = `${baseClasses} ${variantClasses[variant] || variantClasses.primary} ${
    sizeClasses[size] || sizeClasses.md
  } ${className}`;

  if (to) {
    return (
      <Link to={to} className={combined} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={target === "_blank" ? rel || "noopener noreferrer" : rel}
        className={combined}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={combined}
      {...props}
    >
      {children}
    </button>
  );
}
