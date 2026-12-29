import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import Breadcrumb from "@/components/Breadcrumb";
import ContactForm from "@/components/ContactForm";
import EnquiryButtons from "@/components/EnquiryButtons";
import { MapPin, Phone, Mail } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { getSettings } from "@/lib/queries";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Contact Us | Marvel Fountains" };

const MAP_ADDRESS =
  "Marvel Fountains, A-5, Mahalaxmi Five Rd, near navjivan restaurant, Fatehpura, Paldi, Ahmedabad, Gujarat 380007";

export default async function ContactPage() {
  const settings = await getSettings();
  const phones = [settings.contact_phone, settings.contact_phone_2].filter(Boolean) as string[];
  const emails = [settings.contact_email, settings.contact_email_2].filter(Boolean) as string[];
  const contactGroups = [
    { Icon: MapPin, label: "Our Address", items: [{ text: settings.contact_address || MAP_ADDRESS, href: undefined }] },
    { Icon: Phone, label: "Call Our Team", items: phones.map((p) => ({ text: p, href: `tel:${p.replace(/[^\d+]/g, "")}` })) },
    { Icon: Mail, label: "Email Us", items: emails.map((e) => ({ text: e, href: `mailto:${e}` })) },
    ...(settings.whatsapp_number
      ? [{ Icon: WhatsAppIcon, label: "WhatsApp", items: [{ text: "Chat with us", href: `https://wa.me/${settings.whatsapp_number}` }] }]
      : []),
  ].filter((g) => g.items.length);
  const mapQuery = encodeURIComponent(MAP_ADDRESS);

  return (
    <>
      <Header solid title="Contact Us" />
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Contact Us" }]} />

      <section data-sec="contact-details" className="px-7 max-md:px-4 pb-20">
        <div className="max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14">
          <Reveal variant="fade-left">
            <div className="flex items-center gap-3.5 mb-4.5 text-gold-ink text-xs font-semibold tracking-[3px] uppercase before:content-[''] before:w-8.5 before:h-px before:bg-gold">
              Contact Us
            </div>
            <h3 className="text-ink text-[26px] mb-4.5 font-bold font-serif">Let&apos;s Build Something Beautiful</h3>
            <p className="text-muted font-light">
              Reach out to discuss your fountain requirements, custom designs and installation projects.
            </p>
            <div className="w-12 h-[3px] rounded-full bg-gold mt-3 mb-7" />
            <div className="flex flex-col gap-4">
              {contactGroups.map(({ Icon, label, items }) => (
                <div
                  key={label}
                  className="flex gap-5 items-center p-5 rounded-2xl border border-line bg-white shadow-[0_4px_20px_rgba(0,0,0,0.04)] transition-all hover:shadow-[0_10px_30px_rgba(0,0,0,0.08)] hover:border-gold/50"
                >
                  <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-gold/15 text-gold-ink shrink-0">
                    <Icon size={20} strokeWidth={1.75} />
                  </div>
                  <div className="min-w-0">
                    <h5 className="text-navy-deep text-xs font-bold uppercase tracking-[1.5px] mb-1">{label}</h5>
                    {items.map(({ text, href }) =>
                      href ? (
                        <a
                          key={text}
                          href={href}
                          target={href.startsWith("http") ? "_blank" : undefined}
                          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="block text-sm leading-7 text-muted break-words transition-colors hover:text-gold-ink"
                        >
                          {text}
                        </a>
                      ) : (
                        <p key={text} className="text-sm leading-7 text-muted break-words">
                          {text}
                        </p>
                      )
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal variant="fade-right">
            <ContactForm />
            <p className="mt-6 mb-3 text-center text-sm text-muted">Prefer to talk? Message or call us directly:</p>
            <EnquiryButtons className="justify-center" />
          </Reveal>
        </div>
      </section>

      <section data-sec="contact-map" className="px-7 max-md:px-4 pb-30">
        <div className="max-w-[1240px] mx-auto">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
              <div>
                <div className="flex items-center gap-3.5 mb-3 text-gold-ink text-xs font-semibold tracking-[3px] uppercase before:content-[''] before:w-8.5 before:h-px before:bg-gold">
                  Visit Us
                </div>
                <h3 className="text-ink text-[26px] font-bold font-serif">Find Our Office</h3>
                <p className="text-muted text-sm mt-2 max-w-xl">{MAP_ADDRESS}</p>
              </div>
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-b from-gold-soft via-gold to-gold-deep text-navy-deep text-sm font-semibold tracking-wide shadow-[0_6px_16px_rgba(234,171,12,0.3)] transition-opacity hover:opacity-90"
              >
                <MapPin size={16} /> Get Directions
              </a>
            </div>
            <div className="overflow-hidden rounded-3xl border border-line shadow-[0_10px_40px_rgba(0,0,0,0.08)]">
              <iframe
                title="Marvel Fountains location"
                src={`https://maps.google.com/maps?q=${mapQuery}&z=16&output=embed`}
                className="w-full h-[450px] max-md:h-[320px] border-0 block"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </>
  );
}
