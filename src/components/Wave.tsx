// Decorative blue / gold waves. "hero" sits on the bottom edge of a dark photo, "light" on the
// bottom of a light section, "footer" is the gold ribbon above the copyright line.
export default function Wave({ variant, className = "" }: { variant: "hero" | "light" | "footer"; className?: string }) {
  return (
    <svg viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true" className={`pointer-events-none block w-full ${className}`}>
      {variant === "hero" && (
        <>
          <path fill="#0f7fc4" d="M0 48C260 130 520 96 760 52S1220 0 1440 44V120H0Z" />
          <path fill="var(--gold)" d="M0 66C260 132 520 108 760 66S1220 18 1440 40V50C1220 30 1000 34 760 78S260 138 0 78Z" />
          <path fill="#55beea" d="M0 78C260 138 520 116 760 78S1220 32 1440 54V120H0Z" />
          <path fill="var(--page)" d="M0 96C260 142 520 126 760 92S1220 50 1440 74V120H0Z" />
        </>
      )}
      {variant === "light" && (
        <>
          <path fill="#a9ddf7" d="M0 50C240 0 460 20 720 62S1200 96 1440 22V120H0Z" />
          <path fill="#55beea" fillOpacity="0.75" d="M0 92C260 40 520 50 780 84S1220 100 1440 52V120H0Z" />
          <path fill="#2a9fdc" fillOpacity="0.7" d="M0 106C300 70 560 84 820 104S1240 108 1440 84V120H0Z" />
        </>
      )}
      {variant === "footer" && (
        <>
          <path fill="#0b6fb0" d="M0 96C300 40 520 70 780 82S1220 60 1440 20V62C1220 96 1000 112 760 106S300 76 0 104Z" />
          <path fill="var(--gold)" d="M0 92C300 30 520 56 780 66S1220 40 1440 4V26C1220 62 1000 86 760 80S300 48 0 98Z" />
        </>
      )}
    </svg>
  );
}
