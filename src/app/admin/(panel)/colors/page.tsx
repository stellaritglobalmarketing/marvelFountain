import { Palette } from "lucide-react";
import ActionForm from "@/components/admin/ActionForm";
import ColorInput from "@/components/admin/ColorInput";
import { cardClass, helpClass, labelClass } from "@/components/admin/styles";
import { saveSettings } from "@/lib/admin/actions";
import { colourGroups } from "@/lib/admin/resources";
import { query } from "@/lib/db";

export default async function ColorsPage() {
  const rows = await query<{ k: string; v: string }>("SELECT k, v FROM settings");
  const values = Object.fromEntries(rows.map((r) => [r.k, r.v]));

  return (
    <div className="max-w-[820px]">
      <div className="mb-6 flex items-start gap-3">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-600">
          <Palette size={24} />
        </span>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Website Colours</h1>
          <p className="text-slate-500">
            Change the website&apos;s colours and the background of any section. Leave a box empty (press
            &ldquo;Default&rdquo;) to keep the original colour. Pick light backgrounds so the text stays easy to read.
          </p>
        </div>
      </div>
      <ActionForm action={saveSettings} submitLabel="Save colours" successMessage="Saved! The website colours have been updated.">
        {colourGroups.map((g) => (
          <section key={g.title} className={`${cardClass} space-y-5 p-5 sm:p-6`}>
            <h2 className="text-lg font-semibold text-slate-900">{g.title}</h2>
            {g.fields.map((s) => (
              <div key={s.k}>
                <label htmlFor={s.k} className={labelClass}>
                  {s.label}
                </label>
                <ColorInput name={s.k} defaultValue={values[s.k] ?? ""} fallback={s.fallback ?? "#ffffff"} />
                {s.help && <p className={helpClass}>{s.help}</p>}
              </div>
            ))}
          </section>
        ))}
      </ActionForm>
    </div>
  );
}
