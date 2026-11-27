export type SymbolId =
  "tree" | "gift" | "snowflake" | "star" | "bell" | "candy";

const PATHS: Record<SymbolId, React.ReactNode> = {
  tree: (
    <>
      <path d="M32 6L48 28H40L52 44H12L24 28H16Z" />
      <path d="M28 44h8v12h-8z" />
    </>
  ),
  gift: (
    <>
      <rect x="10" y="26" width="44" height="28" />
      <rect x="8" y="18" width="48" height="10" />
      <path d="M32 18v36" />
      <path d="M32 18c-4-10-14-10-14-4s10 4 14 4zM32 18c4-10 14-10 14-4s-10 4-14 4z" />
    </>
  ),
  snowflake: (
    <>
      <path d="M32 6v52M9.500 19l45 26M54.500 19l-45 26" />
      <path d="M26 12l6 6 6-6M26 52l6-6 6 6" />
    </>
  ),
  bell: (
    <>
      <path d="M32 10c-8 0-14 7-14 16v10l-6 8h40l-6-8V26c0-9-6-16-14-16z" />
      <path d="M27 48a5 5 0 0 0 10 0" />
    </>
  ),
  candy: (
    <>
      <path d="M22 56V20a12 12 0 0 1 24 0v4" />
      <path d="M22 28l9-5M22 38l9-5M22 48l9-5" />
    </>
  ),
  star: (
    <path d="M32 8L38.500 24.500 56 25.500 42.500 36.500 47 53.500 32 43.500 17 53.500 21.500 36.500 8 25.500 25.500 24.500Z" />
  ),
};

export function SymbolGlyph({
  symbol,
  className = "",
}: {
  symbol: SymbolId;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      {PATHS[symbol]}
    </svg>
  );
}
