"use client";

import { useState } from "react";
import { inputClass, secondaryButton } from "./styles";

const HEX = /^#[0-9a-f]{6}$/i;

// Colour picker plus a typed code; "Default" clears it so the site uses its built-in colour.
export default function ColorInput({ name, defaultValue, fallback }: { name: string; defaultValue: string; fallback: string }) {
  const [value, setValue] = useState(defaultValue);
  const shown = HEX.test(value) ? value : fallback;

  return (
    <div className="flex flex-wrap items-center gap-3">
      <input
        type="color"
        aria-label="Pick a colour"
        value={shown}
        onChange={(e) => setValue(e.target.value)}
        className="h-12 w-16 cursor-pointer rounded-xl border border-slate-300 bg-white p-1"
      />
      <input
        id={name}
        name={name}
        value={value}
        onChange={(e) => setValue(e.target.value.trim())}
        placeholder={fallback}
        maxLength={7}
        className={`${inputClass} max-w-[160px] font-mono uppercase`}
      />
      <button type="button" onClick={() => setValue("")} className={secondaryButton}>
        Default
      </button>
      {value !== "" && !HEX.test(value) && <span className="text-sm text-red-600">Use a code like #1AA6DC</span>}
    </div>
  );
}
