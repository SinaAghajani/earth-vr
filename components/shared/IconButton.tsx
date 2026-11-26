import type { ButtonHTMLAttributes, ReactNode } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  icon: ReactNode;
  label: string;
  variant?: "default" | "primary" | "danger";
};

const variants = {
  default: "border-white/10 bg-white/5 text-white hover:bg-white/10",
  primary: "border-cyan-400/20 bg-cyan-500 text-slate-950 hover:bg-cyan-400",
  danger: "border-red-400/20 bg-red-500/10 text-red-300 hover:bg-red-500/20",
};

export default function IconButton({
  icon,
  label,
  variant = "default",
  className = "",
  type = "button",
  ...props
}: Props) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={[
        "inline-flex items-center justify-center gap-2",
        "rounded-xl border px-4 py-3 text-sm font-medium",
        "transition duration-200 disabled:cursor-not-allowed",
        "disabled:opacity-40",
        variants[variant],
        className,
      ].join(" ")}
      {...props}
    >
      <span aria-hidden="true">{icon}</span>
      <span>{label}</span>
    </button>
  );
}
