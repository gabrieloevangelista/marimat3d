"use client";

import { useEffect, useState } from "react";
import { clampQty } from "@/lib/products";

type Props = { value: number; label: string; onChange: (v: number) => void };

export default function QtyStepper({ value, label, onChange }: Props) {
  const [text, setText] = useState(String(value));
  useEffect(() => setText(String(value)), [value]);

  const commit = (raw: string) => {
    const v = clampQty(raw);
    setText(String(v));
    onChange(v);
  };

  return (
    <div className="qty">
      <button type="button" aria-label="Diminuir" onClick={() => commit(String((parseInt(text, 10) || 0) - 10))}>
        &minus;
      </button>
      <input
        type="number"
        inputMode="numeric"
        min={1}
        value={text}
        aria-label={label}
        onChange={(e) => {
          setText(e.target.value);
          if (e.target.value !== "") onChange(clampQty(e.target.value));
        }}
        onBlur={(e) => commit(e.target.value)}
      />
      <button type="button" aria-label="Aumentar" onClick={() => commit(String((parseInt(text, 10) || 0) + 10))}>
        +
      </button>
    </div>
  );
}
