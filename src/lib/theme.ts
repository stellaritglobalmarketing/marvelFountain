// Website colours an admin can change under Admin → Settings → Website colours.
// An empty setting keeps the default from globals.css.

export const themeColors = [
  { k: "theme_gold", cssVar: "--gold", label: "Main colour (buttons, highlights)", fallback: "#f0c24b" },
  { k: "theme_cyan", cssVar: "--cyan", label: "Second colour (links, accents)", fallback: "#1aa6dc" },
  { k: "theme_ink", cssVar: "--ink", label: "Heading text colour", fallback: "#0f2a40" },
  { k: "theme_tint", cssVar: "--tint", label: "Light background shade (section gradient)", fallback: "#a9e2fa" },
] as const;

const HEX = /^#[0-9a-f]{6}$/i;

/** Returns a safe #rrggbb value or "" (keeps the default). */
export function cleanColor(v: unknown): string {
  const s = String(v ?? "").trim();
  return HEX.test(s) ? s.toLowerCase() : "";
}

/** CSS that overrides only the colours the admin changed, plus their lighter and darker shades. */
export function themeCss(settings: Record<string, string | undefined>): string {
  const lines: string[] = [];
  for (const c of themeColors) {
    const v = cleanColor(settings[c.k]);
    if (!v || v === c.fallback) continue;
    lines.push(`${c.cssVar}:${v};`);
    if (c.cssVar === "--gold")
      lines.push(`--gold-deep:color-mix(in srgb,${v} 86%,black);`, `--gold-soft:color-mix(in srgb,${v} 70%,white);`);
    if (c.cssVar === "--cyan")
      lines.push(`--cyan-deep:color-mix(in srgb,${v} 88%,black);`, `--cyan-soft:color-mix(in srgb,${v} 50%,white);`);
  }
  return lines.length ? `:root{${lines.join("")}}` : "";
}
