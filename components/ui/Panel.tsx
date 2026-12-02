import clsx from "clsx";

interface PanelProps {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "gradient" | "dark";
  radius?: "default" | "large" | "full";
  padding?: "none" | "default" | "large";
}

export function Panel({
  children,
  className,
  variant = "default",
  radius = "default",
  padding = "default",
}: PanelProps) {
  const variants = {
    default: "bg-white",
    gradient: "bg-gradient-to-b from-[rgb(242,244,246)] to-white",
    dark: "bg-ink",
  };

  const radii = {
    default: "rounded-[12px]",
    large: "rounded-[56px]",
    full: "rounded-[100px]",
  };

  const paddings = {
    none: "",
    default: "p-6 lg:p-8",
    large: "px-[104px] py-[104px]",
  };

  return (
    <div
      className={clsx(
        variants[variant],
        radii[radius],
        paddings[padding],
        className,
      )}
    >
      {children}
    </div>
  );
}
