import Link from "next/link";
import Wave from "@/components/Wave";
import EnquiryButtons from "./EnquiryButtons";

export default function CtaSection() {
  return (
    <section data-sec="cta" className="bg-gradient-to-br from-(--tint) via-[#f3fbff] to-(--tint) text-center relative overflow-hidden px-7 max-md:px-4 py-30 border-t border-line">
      <Wave variant="light" className="absolute inset-x-0 -bottom-px z-[1] h-24 max-md:h-14" />
      <div className="absolute -inset-[10%] bg-[radial-gradient(circle_at_30%_40%,rgba(234,171,12,0.05),transparent_55%)] animate-kenburns" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(1,37,56,0.05),transparent_45%)]" />
      <div className="max-w-[1240px] mx-auto relative z-[2]">
        <h2 className="text-[32px] mb-4 font-semibold tracking-[-0.02em] text-ink md:text-[46px]">
          Have a Fountain Project in Mind?
        </h2>
        <p className="text-muted mb-8.5 text-[18px] font-light">
          Connect with our team to discuss your project requirements and explore suitable fountain solutions.
        </p>
        <Link
          href="/contact"
          className="relative overflow-hidden inline-block rounded-full bg-gradient-to-b from-gold-soft via-gold to-gold-deep text-navy-deep px-9 py-4 text-xs font-bold tracking-widest uppercase shadow-[0_10px_30px_rgba(234,171,12,0.35)] transition-all hover:shadow-[0_14px_36px_rgba(234,171,12,0.45)] hover:-translate-y-0.5 active:translate-y-0 active:shadow-[0_4px_10px_rgba(234,171,12,0.35)]"
        >
          Get Free Quote
        </Link>
        <EnquiryButtons className="mt-5 justify-center" />
      </div>
    </section>
  );
}
