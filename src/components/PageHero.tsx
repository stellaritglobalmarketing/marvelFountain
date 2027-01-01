import Image from "next/image";
import Link from "next/link";
import Wave from "@/components/Wave";

type Crumb = { label: string; href?: string };

// Desktop: title over a full-bleed photo. Mobile (Fontana-style): the photo sits under the
// solid header on its own, and a big centred title follows on the page background.
export default function PageHero({
  title,
  image,
  crumbs,
  tall = false,
  bright = false,
  contain = false,
  imageClass,
  heightClass,
  intro,
  children,
}: {
  title: React.ReactNode;
  image: string;
  crumbs: Crumb[];
  tall?: boolean;
  /** Photo stays bright: dark only behind the text on the left, title sits near the top. */
  bright?: boolean;
  /** Show the whole photo (no crop); the empty sides are filled with a blurred copy. */
  contain?: boolean;
  /** Override the photo position (turns off the slow zoom), e.g. "object-[center_75%]". */
  imageClass?: string;
  /** Override the desktop banner height, e.g. to match a wide photo. */
  heightClass?: string;
  intro?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <>
      <section
        className={`relative overflow-hidden bg-page md:flex md:bg-navy-deep ${bright ? "md:items-start" : "md:items-end"} ${
          heightClass ?? (tall ? "md:min-h-[88vh]" : "md:min-h-[58vh]")
        }`}
      >
        <div className={`relative overflow-hidden bg-navy-deep max-md:mt-20 max-md:h-[72svh] md:absolute md:inset-0 ${imageClass ? "md:bottom-10" : ""}`}>
          {contain ? (
            <>
              <Image src={image} alt="" aria-hidden fill sizes="20vw" className="hidden scale-110 object-cover opacity-70 blur-2xl md:block" />
              <Image src={image} alt="" fill priority sizes="100vw" className="object-cover md:object-contain" />
            </>
          ) : (
            <Image src={image} alt="" fill priority sizes="100vw" className={`object-cover ${imageClass ?? `animate-kenburns ${bright ? "object-[78%_center]" : ""}`}`} />
          )}
          {bright ? (
            <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(1,22,38,0.7),rgba(1,22,38,0.35)_45%,transparent_70%),linear-gradient(180deg,rgb(1,22,38),rgba(1,22,38,0.6)_12%,transparent_35%)] md:block" />
          ) : (
            <>
              <div className="absolute inset-0 hidden bg-[linear-gradient(180deg,rgba(1,37,56,0.6),rgba(1,37,56,0.35)_45%,rgba(1,37,56,0.95))] md:block" />
              <div className="absolute -inset-[5%] hidden bg-[radial-gradient(circle_at_75%_30%,rgba(85,190,234,0.12),transparent_55%)] md:block" />
            </>
          )}
        </div>

        <div
          className={`relative z-[1] mx-auto w-full max-w-[1240px] px-7 md:pb-16 ${bright ? "md:pt-[170px]" : "md:pt-[150px]"} max-md:px-4 max-md:pt-24 max-md:pb-6 ${
            tall ? "" : "max-md:text-center"
          }`}
        >
          <nav className={`animate-hero-rise mb-6 uppercase ${imageClass ? "text-[17px] font-medium" : "text-xs"} tracking-wide text-[#d5e6f0] max-md:hidden`}>
            {crumbs.map((c, i) => (
              <span key={c.label}>
                {c.href ? (
                  <Link href={c.href} className="text-gold hover:text-cyan transition-colors">
                    {c.label}
                  </Link>
                ) : (
                  c.label
                )}
                {i < crumbs.length - 1 && <span className="mx-2">/</span>}
              </span>
            ))}
          </nav>
          <h1
            className={`animate-hero-rise leading-[1.12] text-white max-md:text-[46px] max-md:font-bold max-md:leading-[1.02] max-md:tracking-[-0.035em] max-md:text-ink ${
              tall ? "max-w-[980px] text-[36px] font-normal md:text-[52px] lg:text-[68px]" : "text-[44px] font-semibold md:text-[68px]"
            }`}
            style={{ animationDelay: "0.12s" }}
          >
            {title}
          </h1>
          {bright && !imageClass && (
            <span
              aria-hidden
              className="animate-hero-rise mt-8 block h-1 w-24 rounded-full bg-gold max-md:mt-6"
              style={{ animationDelay: "0.2s" }}
            />
          )}
          {children && (
            <div className="animate-hero-rise mt-6 max-md:mt-8 max-md:flex max-md:justify-center" style={{ animationDelay: "0.28s" }}>
              {children}
            </div>
          )}
        </div>
        <Wave variant="hero" className="absolute inset-x-0 -bottom-px h-14 max-md:hidden" />
      </section>

      {/* Mobile: large grey lead-in under the title */}
      {intro && (
        <p className="bg-page px-4 pt-14 pb-6 text-center text-[34px] font-normal leading-[1.2] tracking-[-0.025em] text-muted/70 md:hidden">
          {intro}
        </p>
      )}
    </>
  );
}
