import type { HTMLAttributes, ReactNode } from "react";

export type SectionProps = HTMLAttributes<HTMLElement> & {
  children: ReactNode;
  width?: "narrow" | "standard" | "wide" | "full";
  spacing?: "compact" | "default" | "spacious";
};

export function Section({
  children,
  width = "standard",
  spacing = "default",
  className = "",
  ...props
}: SectionProps) {
  return (
    <section className={`j18m-section j18m-section--${spacing} ${className}`.trim()} {...props}>
      <div className={`j18m-container j18m-container--${width}`}>{children}</div>
    </section>
  );
}
