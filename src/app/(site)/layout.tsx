import FloatingContact from "@/components/FloatingContact";
import SmoothScroll from "@/components/SmoothScroll";
import { getSettings } from "@/lib/queries";
import { themeCss } from "@/lib/theme";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const css = themeCss(await getSettings()); // only #rrggbb values reach here (cleanColor)
  return (
    <>
      {css && <style>{css}</style>}
      <SmoothScroll />
      {/* clip, not hidden: stops slide-in animations widening the page on phones without making a scroll container */}
      <div className="overflow-x-clip">{children}</div>
      <FloatingContact />
    </>
  );
}
