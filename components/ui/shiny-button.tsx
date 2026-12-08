import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";
import { cn } from "@/lib/utils";
type Base = { children: ReactNode; size?: "small" | "regular" };
type Props = Base &
  (
    | (ButtonHTMLAttributes<HTMLButtonElement> & { href?: never })
    | (AnchorHTMLAttributes<HTMLAnchorElement> & {
        href: string;
        disabled?: boolean;
      })
  );
export function ShinyButton({
  children,
  size = "regular",
  className,
  ...props
}: Props) {
  const classes = cn("shiny", size === "small" && "shiny-small", className);
  const label = <span>{children}</span>;
  if (typeof props.href === "string") {
    const { disabled, ...link } = props;
    return disabled ? (
      <span aria-disabled="true" className={classes}>
        {label}
      </span>
    ) : (
      <a {...link} className={classes}>
        {label}
      </a>
    );
  }
  return (
    <button type="button" {...props} className={classes}>
      {label}
    </button>
  );
}
