import type { HTMLAttributes, ReactNode } from "react";

export type CardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  interactive?: boolean;
  featured?: boolean;
};

export function Card({ children, interactive = false, featured = false, className = "", ...props }: CardProps) {
  const classes = [
    "j18m-card",
    interactive ? "j18m-card--interactive" : "",
    featured ? "j18m-card--featured" : "",
    className
  ].filter(Boolean).join(" ");

  return <div className={classes} {...props}>{children}</div>;
}
