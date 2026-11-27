import type { ExpressionId } from "@/types/character";
import { asset } from "@/lib/asset";

/** Small round face for scenes where the Grinch comments from the side. */
export function GrinchAvatar({
  expression,
  size = 56,
}: {
  expression: ExpressionId;
  size?: number;
}) {
  return (
    <div
      role="img"
      aria-label={`Le Grinch (${expression})`}
      className="shrink-0 rounded-full border border-gold/60 bg-bg bg-no-repeat shadow-[0_0_24px_rgba(156,203,67,0.25)]"
      style={{
        width: size,
        height: size,
        backgroundImage: `url(${asset(`/grinch/${expression}.webp`)})`,
        backgroundSize: "290%",
        backgroundPosition: "50% 30%",
      }}
    />
  );
}
