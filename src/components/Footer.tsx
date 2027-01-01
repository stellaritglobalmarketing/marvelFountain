import Image from "next/image";
import Link from "next/link";
import InstagramIcon from "@/components/InstagramIcon";
import Wave from "@/components/Wave";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { getMenu, getSettings, type NavLink } from "@/lib/queries";

// Social links come from the admin menu, so the icon is picked from the label or URL.
function SocialIcon({ link }: { link: NavLink }) {
  const key = `${link.label} ${link.href}`.toLowerCase();
  if (key.includes("instagram")) return <InstagramIcon size={20} className="shrink-0 text-[#E4405F]" />;
  if (key.includes("whatsapp") || key.includes("wa.me")) return <WhatsAppIcon size={20} className="shrink-0 text-[#25D366]" />;
  return null;
}

function LinkColumn({ title, links, external }: { title: string; links: NavLink[]; external?: boolean }) {
  return (
    <div>
      <h5 className="text-ink mb-3 text-[14px] tracking-wide uppercase font-semibold">{title}</h5>
      <ul className="space-y-1.5">
        {links.map((l, i) => (
          <li key={`${l.label}-${i}`}>
            {external ? (
              <a
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="inline-flex items-center gap-2.5 text-[14px] hover:text-gold-ink transition-colors"
              >
                <SocialIcon link={l} />
                {l.label}
              </a>
            ) : (
              <Link href={l.href} className="text-[14px] hover:text-gold-ink transition-colors">{l.label}</Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function Footer() {
  const [settings, quick, products, social] = await Promise.all([
    getSettings(),
    getMenu("footer_quick"),
    getMenu("footer_products"),
    getMenu("footer_social"),
  ]);

  return (
    <footer data-sec="footer" className="on-dark bg-navy text-muted px-7 max-md:px-4 pt-9 pb-4 border-t border-line">
      <div className="max-w-[1240px] mx-auto grid grid-cols-2 md:grid-cols-[2fr_1fr_1fr_1fr] gap-x-11 gap-y-7 pb-2">
        <div>
          <div className="mb-2.5">
            <Image src="/logo-header.png" alt="Marvel Fountains logo" height={73} width={249} className="w-auto" style={{ height: "52px", width: "auto" }} />
          </div>
          <p className="text-[16px] font-medium">{settings.footer_tagline}</p>
          <div className="mt-3 space-y-1 text-[14px]">
            {settings.contact_address && <p>{settings.contact_address}</p>}
            {[settings.contact_phone, settings.contact_phone_2].filter(Boolean).map((p) => (
              <a key={p} href={`tel:${p!.replace(/[^\d+]/g, "")}`} className="block hover:text-gold-ink transition-colors">
                {p}
              </a>
            ))}
            {[settings.contact_email, settings.contact_email_2].filter(Boolean).map((e) => (
              <a key={e} href={`mailto:${e}`} className="block hover:text-gold-ink transition-colors">
                {e}
              </a>
            ))}
          </div>
        </div>
        <LinkColumn title="Quick Links" links={quick} />
        <LinkColumn title="Products" links={products} />
        <LinkColumn title="Follow Us" links={social} external />
      </div>
      <div className="-mx-7 max-md:-mx-4">
        <Wave variant="footer" className="h-12 max-md:h-8" />
      </div>
      <div className="max-w-[1240px] mx-auto mt-3 text-center text-xs text-muted">
        © 2026 Marvel Fountains. All Rights Reserved.
      </div>
    </footer>
  );
}
