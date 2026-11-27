import type { ButtonHTMLAttributes, Ref } from "react";

type Variant = "primary" | "ghost";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  ref?: Ref<HTMLButtonElement>;
}

const BASE =
  "inline-flex min-h-12 items-center justify-center px-6 text-[0.8rem] font-medium uppercase tracking-[0.3em] transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-glow";

const VARIANTS: Record<Variant, string> = {
  primary:
    "border border-gold/70 bg-deep/60 text-ink hover:bg-grinch hover:text-bg active:bg-glow active:text-bg",
  ghost: "text-ink-2 hover:text-ink",
};

export function Button({
  variant = "primary",
  className = "",
  ...rest
}: Props) {
  return (
    <button
      type="button"
      className={`${BASE} ${VARIANTS[variant]} ${className}`}
      {...rest}
    />
  );
}
