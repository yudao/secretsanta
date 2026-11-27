import { EXPRESSION_IDS, type ExpressionId } from "@/types/character";
import { asset } from "@/lib/asset";

interface Props {
  expression: ExpressionId;
  className?: string;
}

/**
 * The Grinch is a set of 10 same-framing portraits (public/grinch/*.webp).
 * All are mounted and cross-faded with CSS opacity, so changing expression
 * never waits for a network request.
 */
export function GrinchPortrait({ expression, className = "" }: Props) {
  return (
    <div
      className={`grinch-breathe relative aspect-[3/2] ${className}`}
      style={{
        WebkitMaskImage:
          "radial-gradient(ellipse 50% 56% at 50% 47%, #000 34%, rgba(0,0,0,0.72) 62%, transparent 96%)",
        maskImage:
          "radial-gradient(ellipse 50% 56% at 50% 47%, #000 34%, rgba(0,0,0,0.72) 62%, transparent 96%)",
      }}
      role="img"
      aria-label={`Le Grinch, expression : ${expression}`}
    >
      {EXPRESSION_IDS.map((id) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={id}
          src={asset(`/grinch/${id}.webp`)}
          alt=""
          decoding="async"
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ease-out"
          style={{ opacity: id === expression ? 1 : 0 }}
        />
      ))}
    </div>
  );
}
