import clsx from "clsx";

interface PillTagProps {
  children: React.ReactNode;
  className?: string;
  href?: string;
}

export function PillTag({ children, className, href }: PillTagProps) {
  const base =
    "inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-[9999px] border border-[rgb(202,211,220)] bg-white text-ink transition-colors duration-220";

  if (href) {
    return (
      <a
        className={clsx(base, "hover:bg-rule hover:border-rule", className)}
        href={href}
      >
        {children}
      </a>
    );
  }

  return <span className={clsx(base, className)}>{children}</span>;
}
