// Website colours an admin can change under Admin → Colours.
// An empty setting keeps the built-in colour from globals.css.

export const themeColors = [
  { k: "theme_paper", cssVar: "--paper", label: "Page background (the white)", fallback: "#ffffff" },
  { k: "theme_gold", cssVar: "--gold", label: "Main colour (buttons, highlights)", fallback: "#f0c24b" },
  { k: "theme_cyan", cssVar: "--cyan", label: "Second colour (links, accents)", fallback: "#1aa6dc" },
  { k: "theme_ink", cssVar: "--ink", label: "Heading text colour", fallback: "#0f2a40" },
  { k: "theme_tint", cssVar: "--tint", label: "Light background shade (section gradient)", fallback: "#a9e2fa" },
] as const;

// Every page section that carries a data-sec="…" attribute. Setting k is "sec_" + id.
export const sectionGroups: { title: string; sections: { id: string; label: string }[] }[] = [
  {
    title: "Home page",
    sections: [
      { id: "home-tiles", label: "Picture tiles under the slider" },
      { id: "home-intro", label: "“Fountains” intro and numbers" },
      { id: "home-projects", label: "Featured installations" },
      { id: "home-products", label: "Featured products" },
      { id: "home-reviews", label: "Client stories (reviews)" },
      { id: "home-cta", label: "“Want to create something beautiful?”" },
    ],
  },
  {
    title: "About page",
    sections: [
      { id: "about-intro", label: "Intro text" },
      { id: "about-story", label: "Company story" },
      { id: "about-stats", label: "Numbers" },
      { id: "about-why", label: "Why Marvel" },
      { id: "about-process", label: "How we work" },
      { id: "about-build", label: "What we build" },
      { id: "about-mission", label: "Vision & mission" },
    ],
  },
  {
    title: "Products pages",
    sections: [
      { id: "products-intro", label: "Products page — intro text" },
      { id: "products-groups", label: "Products page — product groups" },
      { id: "products-all", label: "Products page — all products" },
      { id: "product-main", label: "Single product — photos and details" },
      { id: "product-range", label: "Single product — musical fountain range" },
      { id: "product-process", label: "Single product — our process" },
    ],
  },
  {
    title: "Projects, Gallery, Reviews & Contact",
    sections: [
      { id: "projects-intro", label: "Projects — intro text" },
      { id: "projects-featured", label: "Projects — featured installations" },
      { id: "projects-all", label: "Projects — our work across India" },
      { id: "gallery-photos", label: "Gallery — photos" },
      { id: "gallery-videos", label: "Gallery — videos" },
      { id: "reviews-list", label: "Reviews page" },
      { id: "contact-details", label: "Contact — details and form" },
      { id: "contact-map", label: "Contact — office map" },
    ],
  },
  {
    title: "On every page",
    sections: [
      { id: "clients", label: "Our clients logo strip" },
      { id: "cta", label: "Enquiry band above the footer" },
      { id: "footer", label: "Footer" },
    ],
  },
];

export const sectionKey = (id: string) => `sec_${id}`;

const HEX = /^#[0-9a-f]{6}$/i;

/** Returns a safe #rrggbb value or "" (keeps the default). */
export function cleanColor(v: unknown): string {
  const s = String(v ?? "").trim();
  return HEX.test(s) ? s.toLowerCase() : "";
}

/** CSS that overrides only the colours the admin changed. Values are always #rrggbb. */
export function themeCss(settings: Record<string, string | undefined>): string {
  const vars: string[] = [];
  for (const c of themeColors) {
    const v = cleanColor(settings[c.k]);
    if (!v || v === c.fallback) continue;
    vars.push(`${c.cssVar}:${v};`);
    if (c.cssVar === "--gold")
      vars.push(`--gold-deep:color-mix(in srgb,${v} 86%,black);`, `--gold-soft:color-mix(in srgb,${v} 70%,white);`);
    if (c.cssVar === "--cyan")
      vars.push(`--cyan-deep:color-mix(in srgb,${v} 88%,black);`, `--cyan-soft:color-mix(in srgb,${v} 50%,white);`);
  }
  let css = vars.length ? `:root{${vars.join("")}}` : "";
  // ":root [data-sec]" outranks the section gradient in globals.css; "background" also clears that gradient.
  for (const g of sectionGroups)
    for (const s of g.sections) {
      const v = cleanColor(settings[sectionKey(s.id)]);
      if (v) css += `:root [data-sec="${s.id}"]{background:${v}}`;
    }
  return css;
}
