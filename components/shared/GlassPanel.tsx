import type { HTMLAttributes } from "react";

type Props = HTMLAttributes<HTMLDivElement> & {
  padding?: "none" | "sm" | "md" | "lg";
  blur?: "sm" | "md" | "lg";
};

const paddingClasses = {
  none: "p-0",
  sm: "p-3",
  md: "p-4",
  lg: "p-5",
};

const blurClasses = {
  sm: "backdrop-blur-sm",
  md: "backdrop-blur-md",
  lg: "backdrop-blur-xl",
};

export default function GlassPanel({
  children,
  className = "",
  padding = "md",
  blur = "lg",
  ...props
}: Props) {
  return (
    <div
      className={[
        "rounded-2xl border border-white/10",
        "bg-slate-950/75 text-white shadow-2xl",
        paddingClasses[padding],
        blurClasses[blur],
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </div>
  );
}
